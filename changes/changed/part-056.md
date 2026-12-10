# Changed — Bundle Modifications Report (Part 056 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `56 / 73` (**453** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 055](part-055.md) · [Part 057 →](part-057.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/procGenWorker.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/procGenWorker.js` (1854 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2)

#### 1268. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13411-L13413` → after: `L13411-L13413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13411-L13413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13411-L13413) · [Before (L13411-L13413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13411-L13413)

```diff
-       Iw: us,
-       ew: ns,
-       Bw: cs
+       Em: mr,
+       Bm: xr,
+       Nm: Vr
```

#### 1269. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13415-L13416` → after: `L13415-L13416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13415-L13416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13415-L13416) · [Before (L13415-L13416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13415-L13416)

```diff
-     if (void 0 === (0, KG.E)(Gs, ws)) throw new Error(`Custom world-gen cave decoration blockName "${Gs}" not found in blockMetadata`);
-     if (!us && !ns && !cs) throw new Error(`Custom world-gen cave decoration "${Gs}" must allow at least one of floor/walls/ceiling anchoring`);
+     if (void 0 === (0, Vo.A)(or, Wr)) throw new Error(`Custom world-gen cave decoration blockName "${or}" not found in blockMetadata`);
+     if (!mr && !xr && !Vr) throw new Error(`Custom world-gen cave decoration "${or}" must allow at least one of floor/walls/ceiling anchoring`);
```

#### 1270. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13419-L13420` → after: `L13419-L13420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13419-L13420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13419-L13420) · [Before (L13419-L13420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13419-L13420)

```diff
-     if (cs && ZG(Gs, "meta|rot1|top", ws), UG(ss.Hw, Gs, "Hw"), UG(ss.Tw, Gs, "Tw"), !Number.isInteger(ss.hw) || ss.hw < 0) throw new Error(`Custom world-gen cave decoration "${Gs}" minPlacements must be a non-negative integer, got ${ss.hw}`);
-     if (!(0, KG.H)(ss.Sw) && (UG(ss.Sw.Rw, Gs, "depthRamp.deepClusterChance"), ss.Sw.Ww <= ss.Sw.Vw)) throw new Error(`Custom world-gen cave decoration "${Gs}" deepY must be strictly smaller than shallowY, but ${ss.Sw.Ww} <= ${ss.Sw.Vw} `)
+     if (Vr && Xo(or, "meta|rot1|top", Wr), no(rr.Um, or, "Um"), no(rr.zm, or, "zm"), !Number.isInteger(rr.Dm) || rr.Dm < 0) throw new Error(`Custom world-gen cave decoration "${or}" minPlacements must be a non-negative integer, got ${rr.Dm}`);
+     if (!(0, Vo.E)(rr.pm) && (no(rr.pm.Lm, or, "depthRamp.deepClusterChance"), rr.pm.lm <= rr.pm.Qm)) throw new Error(`Custom world-gen cave decoration "${or}" deepY must be strictly smaller than shallowY, but ${rr.pm.lm} <= ${rr.pm.Qm} `)
```

#### 1271. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13424-L13425` → after: `L13424-L13425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13424-L13425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13424-L13425) · [Before (L13424-L13425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13424-L13425)

```diff
-     const us = `${ss}|${ws}`;
-     if (void 0 === (0, KG.E)(us, Gs)) throw new Error(`Custom world-gen cave decoration "${ss}" is missing directional variant "${us}" required for wall/ceiling anchoring`)
+     const mr = `${rr}|${Wr}`;
+     if (void 0 === (0, Vo.A)(mr, or)) throw new Error(`Custom world-gen cave decoration "${rr}" is missing directional variant "${mr}" required for wall/ceiling anchoring`)
```

#### 1272. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13429` → after: `L13429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13429) · [Before (L13429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13429)

```diff
-     if (ss < 0 || ss > 1) throw new Error(`Custom world-gen cave decoration "${ws}" ${Gs} must be in [0, 1], got ${ss}`)
+     if (rr < 0 || rr > 1) throw new Error(`Custom world-gen cave decoration "${Wr}" ${or} must be in [0, 1], got ${rr}`)
```

#### 1273. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13433-L13439` → after: `L13433-L13439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13433-L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13433-L13439) · [Before (L13433-L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13433-L13439)

```diff
-     if (ss.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${ss.frequency}`);
-     if (void 0 === (0, KG.E)(ss.Yw, ws)) throw new Error(`Custom world-gen biome topsoilBlock "${ss.Yw}" not found in blockMetadata`);
-     if (void 0 === (0, KG.E)(ss.aw, ws)) throw new Error(`Custom world-gen biome lowsoilBlock "${ss.aw}" not found in blockMetadata`);
-     if (0 === ss.fw.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const Gs of ss.fw) {
-       if (Gs.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Gs.frequency}`);
-       if (void 0 === (0, KG.E)(Gs.blockName, ws)) throw new Error(`Custom world-gen biome stoneType blockName "${Gs.blockName}" not found in blockMetadata`)
+     if (rr.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${rr.frequency}`);
+     if (void 0 === (0, Vo.A)(rr.Cm, Wr)) throw new Error(`Custom world-gen biome topsoilBlock "${rr.Cm}" not found in blockMetadata`);
+     if (void 0 === (0, Vo.A)(rr.Am, Wr)) throw new Error(`Custom world-gen biome lowsoilBlock "${rr.Am}" not found in blockMetadata`);
+     if (0 === rr.fm.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const or of rr.fm) {
+       if (or.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${or.frequency}`);
+       if (void 0 === (0, Vo.A)(or.blockName, Wr)) throw new Error(`Custom world-gen biome stoneType blockName "${or.blockName}" not found in blockMetadata`)
```

#### 1274. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13444-L13448` → after: `L13444-L13448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13444-L13448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13444-L13448) · [Before (L13444-L13448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13444-L13448)

```diff
-     if (void 0 === (0, KG.E)(ss.blockName, ws)) throw new Error(`Custom world-gen ore blockName "${ss.blockName}" not found in blockMetadata`);
-     if (ss.radius < 0) throw new Error(`Custom world-gen ore "${ss.blockName}" radius must be >= 0, got ${ss.radius}`);
-     if (ss.dw <= 0) throw new Error(`Custom world-gen ore "${ss.blockName}" minDistBetweenDeposits must be > 0, got ${ss.dw}`);
-     if (ss.Cw > ss.mw) throw new Error(`Custom world-gen ore "${ss.blockName}" minY (${ss.Cw}) must be <= maxY (${ss.mw})`);
-     if (ss.iw < 0 || ss.iw > 1) throw new Error(`Custom world-gen ore "${ss.blockName}" spawnChance must be in [0, 1], got ${ss.iw}`)
+     if (void 0 === (0, Vo.A)(rr.blockName, Wr)) throw new Error(`Custom world-gen ore blockName "${rr.blockName}" not found in blockMetadata`);
+     if (rr.radius < 0) throw new Error(`Custom world-gen ore "${rr.blockName}" radius must be >= 0, got ${rr.radius}`);
+     if (rr.hm <= 0) throw new Error(`Custom world-gen ore "${rr.blockName}" minDistBetweenDeposits must be > 0, got ${rr.hm}`);
+     if (rr.xm > rr.Vm) throw new Error(`Custom world-gen ore "${rr.blockName}" minY (${rr.xm}) must be <= maxY (${rr.Vm})`);
+     if (rr.bm < 0 || rr.bm > 1) throw new Error(`Custom world-gen ore "${rr.blockName}" spawnChance must be in [0, 1], got ${rr.bm}`)
```

#### 1275. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13450` → after: `L13450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13450) · [Before (L13450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13450)

```diff
-   Gs(44253);
+   or(53695);
```

#### 1276. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13455-L13458` → after: `L13455-L13458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13455-L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13455-L13458) · [Before (L13455-L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13455-L13458)

```diff
-       dw: 10,
-       Cw: -98,
-       mw: -78,
-       iw: .4
+       hm: 10,
+       xm: -98,
+       Vm: -78,
+       bm: .4
```

#### 1277. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13463-L13466` → after: `L13463-L13466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13463-L13466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13463-L13466) · [Before (L13463-L13466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13463-L13466)

```diff
-       dw: 6,
-       Cw: -40,
-       mw: 20,
-       iw: .6
+       hm: 6,
+       xm: -40,
+       Vm: 20,
+       bm: .6
```

#### 1278. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13470-L13473` → after: `L13470-L13473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13470-L13473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13470-L13473) · [Before (L13470-L13473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13470-L13473)

```diff
-       dw: 10,
-       Cw: -75,
-       mw: -55,
-       iw: .4
+       hm: 10,
+       xm: -75,
+       Vm: -55,
+       bm: .4
```

#### 1279. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13477` → after: `L13477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13477) · [Before (L13477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13477)

```diff
-       uG: null
+       Mm: null
```

#### 1280. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13480` → after: `L13480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13480) · [Before (L13480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13480)

```diff
-     [qG]: () => Gs(44197).c
+     [Bo]: () => or(53641).b
```

#### 1281. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13482` → after: `L13482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13482) · [Before (L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13482)

```diff
-   var CG = Gs(11865);
+   var po = or(11849);
```

#### 1282. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13515` → after: `L13515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13515) · [Before (L13515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13515)

```diff
-       this.rootName = ss, this.rootId = ws, this.metaStr = Gs, this.rot = us, this.open = ns, this.halfblockPlacement = cs, this.Oc = Es, this.treeBase = Ks, this.treeCanopy = bs, this.books = os, this.freshlyGrown = Zs, this.roots = Us, this.lava = Ps, this.top = xs, this.grassR … [truncated]
+       this.rootName = rr, this.rootId = Wr, this.metaStr = or, this.rot = mr, this.open = xr, this.halfblockPlacement = Vr, this.qV = Zr, this.treeBase = dr, this.treeCanopy = Rr, this.books = gr, this.freshlyGrown = Xr, this.roots = nr, this.lava = Sr, this.top = Er, this.grassR … [truncated]
```

#### 1283. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13522` → after: `L13522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13522) · [Before (L13522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13522)

```diff
-       const ns = null !== us && void 0 !== us ? us : ss;
+       const xr = null !== mr && void 0 !== mr ? mr : rr;
```

#### 1284. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13543` → after: `L13543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13543) · [Before (L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13543)

```diff
-           Cs = null !== (cs = yG.find((ss => ws.endsWith(`|${ss}`)))) && void 0 !== cs ? cs : null,
+           pr = null !== (Vr = ao.find((rr => Wr.endsWith(`|${rr}`)))) && void 0 !== Vr ? Vr : null,
```

#### 1285. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13616` → after: `L13616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13616) · [Before (L13616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13616)

```diff
-     return "" === us ? 1 === ws ? ss : `${ss}|meta|rot${ws}` : `${ss}|meta|rot${ws}|${us}`
+     return "" === mr ? 1 === Wr ? rr : `${rr}|meta|rot${Wr}` : `${rr}|meta|rot${Wr}|${mr}`
```

#### 1286. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13629` → after: `L13629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13629) · [Before (L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13629)

```diff
-     return (0, CG.g)(ss.map((ss => {
+     return (0, po.c)(rr.map((rr => {
```

#### 1287. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13714-L13715` → after: `L13714-L13715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13714-L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13714-L13715) · [Before (L13714-L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13714-L13715)

```diff
-     const Ks = null !== (Gs = null !== (us = ss.blockModel) && void 0 !== us ? us : ws.blockModel) && void 0 !== Gs ? Gs : "";
-     "noticeboard_standing_leg" === Ks ? Es = xu : Ks.startsWith("noticeboard_standing") ? Es = Uu : Ks.startsWith("noticeboard_wall") ? Es = Pu : ss.meta.rootName.endsWith(" Directional Arrow") ? Es = cu : ss.meta.rootName.endsWith(" Ladder") ? Es = Zu : ss.meta.rootName.endsWith … [truncated]
+     const dr = null !== (or = null !== (mr = rr.blockModel) && void 0 !== mr ? mr : Wr.blockModel) && void 0 !== or ? or : "";
+     "noticeboard_standing_leg" === dr ? Zr = Bm : dr.startsWith("noticeboard_standing") ? Zr = Sm : dr.startsWith("noticeboard_wall") ? Zr = Em : rr.meta.rootName.endsWith(" Directional Arrow") ? Zr = xm : rr.meta.rootName.endsWith(" Ladder") ? Zr = nm : rr.meta.rootName.endsWith … [truncated]
```

#### 1288. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13717` → after: `L13717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13717) · [Before (L13717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13717)

```diff
-     return null === (ns = Es) || void 0 === ns ? void 0 : ns[((null !== (cs = ss.meta.rot) && void 0 !== cs ? cs : 1) - 1 + bs) % 4]
+     return null === (xr = Zr) || void 0 === xr ? void 0 : xr[((null !== (Vr = rr.meta.rot) && void 0 !== Vr ? Vr : 1) - 1 + Rr) % 4]
```

#### 1289. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13756-L13757` → after: `L13756-L13757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13756-L13757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13756-L13757) · [Before (L13756-L13757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13756-L13757)

```diff
-     const Gs = [yu(ws), ws & ru ? Du : ""].filter(Boolean);
-     return Gs.length ? `${ss}|meta|${Gs.join("|")}` : ss
+     const or = [am(Wr), Wr & Qm ? Fm : ""].filter(Boolean);
+     return or.length ? `${rr}|meta|${or.join("|")}` : rr
```

#### 1290. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13761` → after: `L13761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13761) · [Before (L13761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13761)

```diff
-     return gu.map((ws => (0, CG.g)(function(ss, ws) {
+     return lm.map((Wr => (0, po.c)(function(rr, Wr) {
```

#### 1291. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13794` → after: `L13794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13794) · [Before (L13794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13794)

```diff
-     const us = `${ss}|${ws}|${Gs}`;
+     const mr = `${rr}|${Wr}|${or}`;
```

#### 1292. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13812` → after: `L13812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13812) · [Before (L13812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13812)

```diff
-     return 1 !== ws || Gs ? `${ss}|meta|rot${ws}|${Gs?"open":"closed"}` : ss
+     return 1 !== Wr || or ? `${rr}|meta|rot${Wr}|${or?"open":"closed"}` : rr
```

#### 1293. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13818` → after: `L13818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13818) · [Before (L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13818)

```diff
-     return `${ss}|meta|rot${ws}|${Gs}`
+     return `${rr}|meta|rot${Wr}|${or}`
```

#### 1294. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13821` → after: `L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13821) · [Before (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13821)

```diff
-     Vu = (Wu.map((ss => `${ss} Boomerang`)), ["Cursemetal", "Kingly Amethite", "Kingly Diamond"]),
+     Mm = (Im.map((rr => `${rr} Boomerang`)), ["Cursemetal", "Kingly Amethite", "Kingly Diamond"]),
```

#### 1295. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13823-L13824` → after: `L13823-L13824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13823-L13824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13823-L13824) · [Before (L13823-L13824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13823-L13824)

```diff
-   Gs(431);
-   var pu = Gs(671);
+   or(440);
+   var qm = or(677);
```

#### 1296. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13849-L13850` → after: `L13849-L13850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13849-L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13849-L13850) · [Before (L13849-L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13849-L13850)

```diff
-   du.map((ss => `${ss} Torch`));
-   const iu = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...Wu.map((ss => `${ss} Spade`))],
+   Pm.map((rr => `${rr} Torch`));
+   const jm = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...Im.map((rr => `${rr} Spade`))],
```

#### 1297. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13856` → after: `L13856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13856) · [Before (L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13856)

```diff
-   Gn.LOG, Gn.PLANK, Gn.LEAF, Gn.STONE, Gn.STEM_FRUIT, new pu.c({
+   ox.LOG, ox.PLANK, ox.LEAF, ox.STONE, ox.STEM_FRUIT, new qm.e({
```

#### 1298. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13865` → after: `L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13865) · [Before (L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13865)

```diff
-     return `${ss} Spawn Orb`
+     return `${rr} Spawn Orb`
```

#### 1299. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13869` → after: `L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13869) · [Before (L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13869)

```diff
-     return `${ss} Spawner Block`
+     return `${rr} Spawner Block`
```

#### 1300. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13873` → after: `L13873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13873) · [Before (L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13873)

```diff
-     return `Caught Mob ${ss.replaceAll(" ","_")} ${Nu(ws)}`
+     return `Caught Mob ${rr.replaceAll(" ","_")} ${sm(Wr)}`
```

#### 1301. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13887` → after: `L13887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13887) · [Before (L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13887)

```diff
-     return En[ss] ? En[ss] : `${ss} Painting`
+     return Zx[rr] ? Zx[rr] : `${rr} Painting`
```

#### 1302. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13903` → after: `L13903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13903) · [Before (L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13903)

```diff
-       return ss > 0 && ss < ws ? ss : (ss % ws + ws) % ws
+       return rr > 0 && rr < Wr ? rr : (rr % Wr + Wr) % Wr
```

#### 1303. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13915` → after: `L13915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R13915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L13915) · [Before (L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L13915)

```diff
-       us.min = ss, us.max = "excludeMax" === Gs ? ws : ws + 1;
+       mr.min = rr, mr.max = "excludeMax" === or ? Wr : Wr + 1;
```

#### 1304. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14057` → after: `L14057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14057) · [Before (L14057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14057)

```diff
-     return null !== (Gs = null === ss || void 0 === ss || null === (us = ss.attributes) || void 0 === us || null === (ns = us.customAttributes) || void 0 === ns || null === (cs = ns.enchantments) || void 0 === cs ? void 0 : cs[ws]) && void 0 !== Gs ? Gs : null
+     return null !== (or = null === rr || void 0 === rr || null === (mr = rr.attributes) || void 0 === mr || null === (xr = mr.customAttributes) || void 0 === xr || null === (Vr = xr.enchantments) || void 0 === Vr ? void 0 : Vr[Wr]) && void 0 !== or ? or : null
```

#### 1305. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14086` → after: `L14086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14086) · [Before (L14086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14086)

```diff
-       return Gs <= ws ? ss + Gs : us
+       return or <= Wr ? rr + or : mr
```

#### 1306. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14187` → after: `L14187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14187) · [Before (L14187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14187)

```diff
-     if (0 === ws.size) throw new Error(`No visible variations for mob type: ${ss}.`);
+     if (0 === Wr.size) throw new Error(`No visible variations for mob type: ${rr}.`);
```

#### 1307. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14199` → after: `L14199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14199) · [Before (L14199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14199)

```diff
-         [`${ss}_stage${Ks+1}`]: Object.assign({
+         [`${rr}_stage${dr+1}`]: Object.assign({
```

#### 1308. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14203` → after: `L14203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14203) · [Before (L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14203)

```diff
-         }, null !== (Es = null === us || void 0 === us ? void 0 : us[Ks + 1]) && void 0 !== Es ? Es : {})
+         }, null !== (Zr = null === mr || void 0 === mr ? void 0 : mr[dr + 1]) && void 0 !== Zr ? Zr : {})
```

#### 1309. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14223` → after: `L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14223) · [Before (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14223)

```diff
-             colour: `$t(colour:${Au(Ks)})`
+             colour: `$t(colour:${im(dr)})`
```

#### 1310. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14229` → after: `L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14229) · [Before (L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14229)

```diff
-             colour: `$t(colour:${Au(Ks)})`
+             colour: `$t(colour:${im(dr)})`
```

#### 1311. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14235` → after: `L14235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14235) · [Before (L14235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14235)

```diff
-         rootMetaDesc: `${bs}|meta|rot1|bot`,
+         rootMetaDesc: `${Rr}|meta|rot1|bot`,
```

#### 1312. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14242` → after: `L14242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14242) · [Before (L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14242)

```diff
-       bot: (0, CG.g)([
+       bot: (0, po.c)([
```

#### 1313. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14248` → after: `L14248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14248) · [Before (L14248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14248)

```diff
-       top: (0, CG.g)([
+       top: (0, po.c)([
```

#### 1314. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14254` → after: `L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14254) · [Before (L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14254)

```diff
-       side1: (0, CG.g)([
+       side1: (0, po.c)([
```

#### 1315. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14260` → after: `L14260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14260) · [Before (L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14260)

```diff
-       side2: (0, CG.g)([
+       side2: (0, po.c)([
```

#### 1316. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14266` → after: `L14266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14266) · [Before (L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14266)

```diff
-       side3: (0, CG.g)([
+       side3: (0, po.c)([
```

#### 1317. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14272` → after: `L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14272) · [Before (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14272)

```diff
-       side4: (0, CG.g)([
+       side4: (0, po.c)([
```

#### 1318. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14279` → after: `L14279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14279) · [Before (L14279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14279)

```diff
-     On = [(0, CG.g)([
+     Ax = [(0, po.c)([
```

#### 1319. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14284` → after: `L14284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14284) · [Before (L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14284)

```diff
-     ]), (0, CG.g)([
+     ]), (0, po.c)([
```

#### 1320. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14289` → after: `L14289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14289) · [Before (L14289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14289)

```diff
-     ]), (0, CG.g)([
+     ]), (0, po.c)([
```

#### 1321. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14294` → after: `L14294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14294) · [Before (L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14294)

```diff
-     ]), (0, CG.g)([
+     ]), (0, po.c)([
```

#### 1322. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14300` → after: `L14300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14300) · [Before (L14300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14300)

```diff
-   const In = (0, CG.g)([
+   const fx = (0, po.c)([
```

#### 1323. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14319` → after: `L14319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14319) · [Before (L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14319)

```diff
-         tq: zn.bot
+         dU: Cx.bot
```

#### 1324. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14321` → after: `L14321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14321) · [Before (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14321)

```diff
-       [`${ss}|meta|rot1|top`]: {
+       [`${rr}|meta|rot1|top`]: {
```

#### 1325. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14323` → after: `L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14323) · [Before (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14323)

```diff
-         tq: zn.top
+         dU: Cx.top
```

#### 1326. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14325` → after: `L14325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14325) · [Before (L14325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14325)

```diff
-       [`${ss}|meta|rot1|side`]: {
+       [`${rr}|meta|rot1|side`]: {
```

#### 1327. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14327` → after: `L14327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14327) · [Before (L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14327)

```diff
-         tq: zn.side1
+         dU: Cx.side1
```

#### 1328. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14329` → after: `L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14329) · [Before (L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14329)

```diff
-       [`${ss}|meta|rot2|side`]: {
+       [`${rr}|meta|rot2|side`]: {
```

#### 1329. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14331` → after: `L14331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14331) · [Before (L14331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14331)

```diff
-         tq: zn.side2
+         dU: Cx.side2
```

#### 1330. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14333` → after: `L14333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14333) · [Before (L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14333)

```diff
-       [`${ss}|meta|rot3|side`]: {
+       [`${rr}|meta|rot3|side`]: {
```

#### 1331. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14335` → after: `L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14335) · [Before (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14335)

```diff
-         tq: zn.side3
+         dU: Cx.side3
```

#### 1332. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14337` → after: `L14337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14337) · [Before (L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14337)

```diff
-       [`${ss}|meta|rot4|side`]: {
+       [`${rr}|meta|rot4|side`]: {
```

#### 1333. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14339` → after: `L14339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14339) · [Before (L14339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14339)

```diff
-         tq: zn.side4
+         dU: Cx.side4
```

#### 1334. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14355-L14357` → after: `L14355-L14357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14355-L14357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14355-L14357) · [Before (L14355-L14357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14355-L14357)

```diff
-           rootMetaDesc: `${ss}|meta|rot1|bot`,
-           tq: cs
-         } : us[`${ss}|meta|rot${ws}|${ns}`] = {
+           rootMetaDesc: `${rr}|meta|rot1|bot`,
+           dU: Vr
+         } : mr[`${rr}|meta|rot${Wr}|${xr}`] = {
```

#### 1335. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14359` → after: `L14359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14359) · [Before (L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14359)

```diff
-           tq: cs
+           dU: Vr
```

#### 1336. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14373` → after: `L14373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14373) · [Before (L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14373)

```diff
-     return du.map((Gs => Tn(`${Gs} ${ss} Stairs`, ws(Gs))))
+     return Pm.map((or => hx(`${or} ${rr} Stairs`, Wr(or))))
```

#### 1337. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14377` → after: `L14377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14377) · [Before (L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14377)

```diff
-     const Gs = `_${ss} Top`,
+     const or = `_${rr} Top`,
```

#### 1338. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14383` → after: `L14383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14383) · [Before (L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14383)

```diff
-         tq: Ou[cs],
+         dU: fm[Vr],
```

#### 1339. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14389` → after: `L14389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14389) · [Before (L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14389)

```diff
-       tq: Iu[ns],
+       dU: wm[xr],
```

#### 1340. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14404` → after: `L14404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14404) · [Before (L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14404)

```diff
-         blockModel: `_${ss} Hanging`
+         blockModel: `_${rr} Hanging`
```

#### 1341. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14406` → after: `L14406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14406) · [Before (L14406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14406)

```diff
-       ns = `_${ss} Flag`,
+       xr = `_${rr} Flag`,
```

#### 1342. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14410-L14411` → after: `L14410-L14411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14410-L14411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14410-L14411) · [Before (L14410-L14411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14410-L14411)

```diff
-         rootMetaDesc: `${ns}|meta|rot1|top`,
-         blockModel: `${ns} Hanging`
+         rootMetaDesc: `${xr}|meta|rot1|top`,
+         blockModel: `${xr} Hanging`
```

#### 1343. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14423` → after: `L14423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14423) · [Before (L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14423)

```diff
-       [`${ss}|meta|rot2|bot`]: {
+       [`${rr}|meta|rot2|bot`]: {
```

#### 1344. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14426` → after: `L14426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14426) · [Before (L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14426)

```diff
-       [`${ss}|meta|rot3|bot`]: {
+       [`${rr}|meta|rot3|bot`]: {
```

#### 1345. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14429` → after: `L14429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14429) · [Before (L14429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14429)

```diff
-       [`${ss}|meta|rot4|bot`]: {
+       [`${rr}|meta|rot4|bot`]: {
```

#### 1346. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14433` → after: `L14433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14433) · [Before (L14433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14433)

```diff
-       [`${ns}|meta|rot2|top`]: {
+       [`${xr}|meta|rot2|top`]: {
```

#### 1347. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14436` → after: `L14436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14436) · [Before (L14436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14436)

```diff
-       [`${ns}|meta|rot3|top`]: {
+       [`${xr}|meta|rot3|top`]: {
```

#### 1348. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14439` → after: `L14439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14439) · [Before (L14439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14439)

```diff
-       [`${ns}|meta|rot4|top`]: {
+       [`${xr}|meta|rot4|top`]: {
```

#### 1349. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14442` → after: `L14442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14442) · [Before (L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14442)

```diff
-       [`${ns}|meta|rot1|side`]: {
+       [`${xr}|meta|rot1|side`]: {
```

#### 1350. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14445` → after: `L14445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14445) · [Before (L14445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14445)

```diff
-       [`${ns}|meta|rot2|side`]: {
+       [`${xr}|meta|rot2|side`]: {
```

#### 1351. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14448` → after: `L14448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14448) · [Before (L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14448)

```diff
-       [`${ns}|meta|rot3|side`]: {
+       [`${xr}|meta|rot3|side`]: {
```

#### 1352. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14451` → after: `L14451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14451) · [Before (L14451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14451)

```diff
-       [`${ns}|meta|rot4|side`]: {
+       [`${xr}|meta|rot4|side`]: {
```

#### 1353. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14454` → after: `L14454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14454) · [Before (L14454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14454)

```diff
-       [`${ns}|meta|rot1|bot`]: {
+       [`${xr}|meta|rot1|bot`]: {
```

#### 1354. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14457` → after: `L14457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14457) · [Before (L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14457)

```diff
-       [`${ns}|meta|rot2|bot`]: {
+       [`${xr}|meta|rot2|bot`]: {
```

#### 1355. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14460` → after: `L14460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14460) · [Before (L14460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14460)

```diff
-       [`${ns}|meta|rot3|bot`]: {
+       [`${xr}|meta|rot3|bot`]: {
```

#### 1356. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14463` → after: `L14463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14463) · [Before (L14463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14463)

```diff
-       [`${ns}|meta|rot4|bot`]: {
+       [`${xr}|meta|rot4|bot`]: {
```

#### 1357. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14466` → after: `L14466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14466) · [Before (L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14466)

```diff
-       [`${ss}|meta|rot1|top`]: {
+       [`${rr}|meta|rot1|top`]: {
```

#### 1358. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14469` → after: `L14469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14469) · [Before (L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14469)

```diff
-       [`${ss}|meta|rot2|top`]: {
+       [`${rr}|meta|rot2|top`]: {
```

#### 1359. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14472` → after: `L14472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14472) · [Before (L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14472)

```diff
-       [`${ss}|meta|rot3|top`]: {
+       [`${rr}|meta|rot3|top`]: {
```

#### 1360. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14475` → after: `L14475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14475) · [Before (L14475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14475)

```diff
-       [`${ss}|meta|rot4|top`]: {
+       [`${rr}|meta|rot4|top`]: {
```

#### 1361. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14478` → after: `L14478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14478) · [Before (L14478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14478)

```diff
-       [`${ss}|meta|rot1|side`]: {
+       [`${rr}|meta|rot1|side`]: {
```

#### 1362. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14481` → after: `L14481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14481) · [Before (L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14481)

```diff
-       [`${ss}|meta|rot2|side`]: {
+       [`${rr}|meta|rot2|side`]: {
```

#### 1363. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14484` → after: `L14484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14484) · [Before (L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14484)

```diff
-       [`${ss}|meta|rot3|side`]: {
+       [`${rr}|meta|rot3|side`]: {
```

#### 1364. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14487` → after: `L14487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14487) · [Before (L14487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14487)

```diff
-       [`${ss}|meta|rot4|side`]: {
+       [`${rr}|meta|rot4|side`]: {
```

#### 1365. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14496` → after: `L14496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14496) · [Before (L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14496)

```diff
-     return `${Gs}_${us}`
+     return `${or}_${mr}`
```

#### 1366. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14504` → after: `L14504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14504) · [Before (L14504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14504)

```diff
-     return Vn(ws) === Vn(Gs) ? `${ss}_straight_${Vn(ws)}` : `${ss}_elbow_${Wn(ws,Gs)}`
+     return Ix(Wr) === Ix(or) ? `${rr}_straight_${Ix(Wr)}` : `${rr}_elbow_${ex(Wr,or)}`
```

#### 1367. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14508-L14510` → after: `L14508-L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14508-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14508-L14510) · [Before (L14508-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14508-L14510)

```diff
-     const cs = `meta|${us}|none`;
-     if (ns.rootMetaDesc.split("|").slice(1).join("|") !== cs) throw new Error(`${ss} root hub pipe .rootMetaDesc must be |${cs}, got "${ns.rootMetaDesc}"`);
-     if (void 0 !== ns.blockModel) throw new Error(`${ss} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
+     const Vr = `meta|${mr}|none`;
+     if (xr.rootMetaDesc.split("|").slice(1).join("|") !== Vr) throw new Error(`${rr} root hub pipe .rootMetaDesc must be |${Vr}, got "${xr.rootMetaDesc}"`);
+     if (void 0 !== xr.blockModel) throw new Error(`${rr} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
```

#### 1368. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14521` → after: `L14521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14521) · [Before (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14521)

```diff
-           blockModel: `${ws}_${us}_${Gs}`
+           blockModel: `${Wr}_${mr}_${or}`
```

#### 1369. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14524` → after: `L14524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14524) · [Before (L14524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14524)

```diff
-     for (const bs of Rn) bs !== Gs && (Ks[`${ss}|meta|${us}|${bs}`] = Es(`${ws}_${us}_${bs}`));
+     for (const Rr of tx) Rr !== or && (dr[`${rr}|meta|${mr}|${Rr}`] = Zr(`${Wr}_${mr}_${Rr}`));
```

#### 1370. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14529` → after: `L14529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14529) · [Before (L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14529)

```diff
-     console.assert("meta|conn|none" === Gs.rootMetaDesc.split("|").slice(1).join("|"), `${ss} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === Gs.blockModel, `${ss} root pipe data must NOT set blockModel - the builder fills it per-variant`);
+     console.assert("meta|conn|none" === or.rootMetaDesc.split("|").slice(1).join("|"), `${rr} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === or.blockModel, `${rr} root pipe data must NOT set blockModel - the builder fills it per-variant`);
```

#### 1371. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14540` → after: `L14540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14540) · [Before (L14540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14540)

```diff
-           blockModel: `${ws}_isolated`
+           blockModel: `${Wr}_isolated`
```

#### 1372. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14543` → after: `L14543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14543) · [Before (L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14543)

```diff
-     for (const cs of Rn) ns[`${ss}|meta|conn|${cs}`] = us(`${ws}_end_${cs}`);
+     for (const Vr of tx) xr[`${rr}|meta|conn|${Vr}`] = mr(`${Wr}_end_${Vr}`);
```

#### 1373. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14547` → after: `L14547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14547) · [Before (L14547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14547)

```diff
-         ns[`${ss}|meta|conn|${Wn(Es,Ks)}`] = us(Ln(ws, Es, Ks))
+         xr[`${rr}|meta|conn|${ex(Zr,dr)}`] = mr(vx(Wr, Zr, dr))
```

#### 1374. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14553` → after: `L14553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14553) · [Before (L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14553)

```diff
-     console.assert("meta|rot1" === ws.rootMetaDesc.split("|").slice(1).join("|"), `${ss} root block .rootMetaDesc must be |meta|rot1`);
+     console.assert("meta|rot1" === Wr.rootMetaDesc.split("|").slice(1).join("|"), `${rr} root block .rootMetaDesc must be |meta|rot1`);
```

#### 1375. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14559` → after: `L14559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14559) · [Before (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14559)

```diff
-       [`${ss}|meta|rot2`]: {
+       [`${rr}|meta|rot2`]: {
```

#### 1376. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14562` → after: `L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14562) · [Before (L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14562)

```diff
-       [`${ss}|meta|rot3`]: {
+       [`${rr}|meta|rot3`]: {
```

#### 1377. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14565` → after: `L14565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14565) · [Before (L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14565)

```diff
-       [`${ss}|meta|rot4`]: {
+       [`${rr}|meta|rot4`]: {
```

#### 1378. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14599` → after: `L14599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14599) · [Before (L14599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14599)

```diff
-       [`${ss}|meta|rot2`]: {
+       [`${rr}|meta|rot2`]: {
```

#### 1379. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14603` → after: `L14603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14603) · [Before (L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14603)

```diff
-       [`${ss}|meta|rot3`]: {
+       [`${rr}|meta|rot3`]: {
```

#### 1380. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14607` → after: `L14607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14607) · [Before (L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14607)

```diff
-       [`${ss}|meta|rot4`]: {
+       [`${rr}|meta|rot4`]: {
```

#### 1381. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14620` → after: `L14620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14620) · [Before (L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14620)

```diff
-           translationKey: `item:${Xu(ss)}MobSpawnerBlock`
+           translationKey: `item:${ym(rr)}MobSpawnerBlock`
```

#### 1382. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14623` → after: `L14623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14623) · [Before (L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14623)

```diff
-           translationKey: `item:${Xu(ss)}MobSpawnerBlockDescription`
+           translationKey: `item:${ym(rr)}MobSpawnerBlockDescription`
```

#### 1383. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14625` → after: `L14625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14625) · [Before (L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14625)

```diff
-         itemTexture: `${Au(ss)}_spawner_block_icon`,
+         itemTexture: `${im(rr)}_spawner_block_icon`,
```

#### 1384. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14627` → after: `L14627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14627) · [Before (L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14627)

```diff
-         textureInfo: [`mob_spawner_${Gs}_block_side`, "mob_spawner_block_top"],
+         textureInfo: [`mob_spawner_${or}_block_side`, "mob_spawner_block_top"],
```

#### 1385. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14646` → after: `L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14646) · [Before (L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14646)

```diff
-       us = `${Au(ss)}_painting`,
+       mr = `${im(rr)}_painting`,
```

#### 1386. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14649` → after: `L14649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14649) · [Before (L14649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14649)

```diff
-       ...Yn(`_${Gs} Top Left`, {
+       ...qx(`_${or} Top Left`, {
```

#### 1387. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14654` → after: `L14654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14654) · [Before (L14654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14654)

```diff
-         rootMetaDesc: `_${Gs} Top Left|meta|rot1`,
+         rootMetaDesc: `_${or} Top Left|meta|rot1`,
```

#### 1388. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14658` → after: `L14658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14658) · [Before (L14658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14658)

```diff
-         blockModel: `_${ns} Top Left`,
+         blockModel: `_${xr} Top Left`,
```

#### 1389. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14662` → after: `L14662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14662) · [Before (L14662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14662)

```diff
-       ...Yn(`_${Gs} Top Right`, {
+       ...qx(`_${or} Top Right`, {
```

#### 1390. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14667` → after: `L14667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14667) · [Before (L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14667)

```diff
-         rootMetaDesc: `_${Gs} Top Right|meta|rot1`,
+         rootMetaDesc: `_${or} Top Right|meta|rot1`,
```

#### 1391. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14671` → after: `L14671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14671) · [Before (L14671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14671)

```diff
-         blockModel: `_${ns} Top Right`,
+         blockModel: `_${xr} Top Right`,
```

#### 1392. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14675` → after: `L14675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14675) · [Before (L14675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14675)

```diff
-       ...Yn(`${Gs}`, {
+       ...qx(`${or}`, {
```

#### 1393. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14680` → after: `L14680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14680) · [Before (L14680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14680)

```diff
-         rootMetaDesc: `${Gs}|meta|rot1`,
+         rootMetaDesc: `${or}|meta|rot1`,
```

#### 1394. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14684` → after: `L14684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14684) · [Before (L14684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14684)

```diff
-         blockModel: `_${ns} Bottom Left`,
+         blockModel: `_${xr} Bottom Left`,
```

#### 1395. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14688` → after: `L14688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14688) · [Before (L14688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14688)

```diff
-       ...Yn(`_${Gs} Bottom Right`, {
+       ...qx(`_${or} Bottom Right`, {
```

#### 1396. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14693` → after: `L14693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14693) · [Before (L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14693)

```diff
-         rootMetaDesc: `_${Gs} Bottom Right|meta|rot1`,
+         rootMetaDesc: `_${or} Bottom Right|meta|rot1`,
```

#### 1397. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14697` → after: `L14697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14697) · [Before (L14697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14697)

```diff
-         blockModel: `_${ns} Bottom Right`,
+         blockModel: `_${xr} Bottom Right`,
```

#### 1398. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14705-L14706` → after: `L14705-L14706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14705-L14706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14705-L14706) · [Before (L14705-L14706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14705-L14706)

```diff
-     const cs = `_${ss} Back`,
-       Es = `_${ss} Dish`,
+     const Vr = `_${rr} Back`,
+       Zr = `_${rr} Dish`,
```

#### 1399. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14713` → after: `L14713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14713) · [Before (L14713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14713)

```diff
-           translationKey: `item:${Xu(ss)}`
+           translationKey: `item:${ym(rr)}`
```

#### 1400. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14721` → after: `L14721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14721) · [Before (L14721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14721)

```diff
-         rootMetaDesc: `${ss}|meta|rot1`
+         rootMetaDesc: `${rr}|meta|rot1`
```

#### 1401. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14734` → after: `L14734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14734) · [Before (L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14734)

```diff
-         rootMetaDesc: `${cs}|meta|rot1`
+         rootMetaDesc: `${Vr}|meta|rot1`
```

#### 1402. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14741` → after: `L14741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14741) · [Before (L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14741)

```diff
-         rootMetaDesc: `${Es}|meta|rot1`,
+         rootMetaDesc: `${Zr}|meta|rot1`,
```

#### 1403. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14783` → after: `L14783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14783) · [Before (L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14783)

```diff
-         rootMetaDesc: `${bs}|meta|rot1`,
+         rootMetaDesc: `${Rr}|meta|rot1`,
```

#### 1404. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14835` → after: `L14835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14835) · [Before (L14835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14835)

```diff
-     return `_${Gc} ${Gs} L${ws}`
+     return `_${jx} ${or} L${Wr}`
```

#### 1405. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14839` → after: `L14839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14839) · [Before (L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14839)

```diff
-     return 1 === ss ? Gc : `${Gc} S${ss}`
+     return 1 === rr ? jx : `${jx} S${rr}`
```

#### 1406. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14845` → after: `L14845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14845) · [Before (L14845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14845)

```diff
-         translationKey: `item:small${ss.replaceAll(" ","")}Pod`
+         translationKey: `item:small${rr.replaceAll(" ","")}Pod`
```

#### 1407. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14848` → after: `L14848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14848) · [Before (L14848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14848)

```diff
-       itemTexture: `small_pod_${Au(ss)}_icon`,
+       itemTexture: `small_pod_${im(rr)}_icon`,
```

#### 1408. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14859` → after: `L14859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14859) · [Before (L14859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14859)

```diff
-       [`Small ${ss} Pod`]: {
+       [`Small ${rr} Pod`]: {
```

#### 1409. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14861` → after: `L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14861) · [Before (L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14861)

```diff
-         blockModel: `Small ${ss} Pod`
+         blockModel: `Small ${rr} Pod`
```

#### 1410. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14863` → after: `L14863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14863) · [Before (L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14863)

```diff
-       [`_Small ${ss} Pod Mid`]: {
+       [`_Small ${rr} Pod Mid`]: {
```

#### 1411. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14865` → after: `L14865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14865) · [Before (L14865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14865)

```diff
-         blockModel: `_Small ${ss} Pod Mid`
+         blockModel: `_Small ${rr} Pod Mid`
```

#### 1412. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14867` → after: `L14867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14867) · [Before (L14867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14867)

```diff
-       [`_Small ${ss} Pod Top`]: {
+       [`_Small ${rr} Pod Top`]: {
```

#### 1413. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14869` → after: `L14869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14869) · [Before (L14869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14869)

```diff
-         blockModel: `_Small ${ss} Pod Top`
+         blockModel: `_Small ${rr} Pod Top`
```

#### 1414. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14892` → after: `L14892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14892) · [Before (L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14892)

```diff
-     console.assert("meta|rot1|bot" === ws.rootMetaDesc.split("|").slice(1).join("|"), `${ss} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof ws.blockModel, `${ss} root block .blockModel must be a string`);
+     console.assert("meta|rot1|bot" === Wr.rootMetaDesc.split("|").slice(1).join("|"), `${rr} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof Wr.blockModel, `${rr} root block .blockModel must be a string`);
```

#### 1415. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14910` → after: `L14910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14910) · [Before (L14910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14910)

```diff
-         yRotOffset: Math.PI + (null !== cs && void 0 !== cs ? cs : 0),
+         yRotOffset: Math.PI + (null !== Vr && void 0 !== Vr ? Vr : 0),
```

#### 1416. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14919` → after: `L14919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14919) · [Before (L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14919)

```diff
-         [`${ss}|meta|rot1|top`]: {
+         [`${rr}|meta|rot1|top`]: {
```

#### 1417. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14923` → after: `L14923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14923) · [Before (L14923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14923)

```diff
-       [`${ss}|meta|rot1|side`]: {
+       [`${rr}|meta|rot1|side`]: {
```

#### 1418. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14926` → after: `L14926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14926) · [Before (L14926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14926)

```diff
-       [`${ss}|meta|rot2|side`]: {
+       [`${rr}|meta|rot2|side`]: {
```

#### 1419. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14929` → after: `L14929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14929) · [Before (L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14929)

```diff
-       [`${ss}|meta|rot3|side`]: {
+       [`${rr}|meta|rot3|side`]: {
```

#### 1420. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14932` → after: `L14932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R14932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L14932) · [Before (L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L14932)

```diff
-       [`${ss}|meta|rot4|side`]: {
+       [`${rr}|meta|rot4|side`]: {
```

#### 1421. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15038` → after: `L15038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15038) · [Before (L15038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15038)

```diff
-       animTextures: [0, 1, 2, 3].map((ws => `${ss}_running${ws}`)),
+       animTextures: [0, 1, 2, 3].map((Wr => `${rr}_running${Wr}`)),
```

#### 1422. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15046-L15047` → after: `L15046-L15047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15046-L15047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15046-L15047) · [Before (L15046-L15047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15046-L15047)

```diff
-     const cs = Gs ? rc(`${ss}_side`) : `${ss}_side`,
-       Es = null !== (us = ws.underside) && void 0 !== us ? us : "machine_side";
+     const Vr = or ? LV(`${rr}_side`) : `${rr}_side`,
+       Zr = null !== (mr = Wr.underside) && void 0 !== mr ? mr : "machine_side";
```

#### 1423. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15049` → after: `L15049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15049) · [Before (L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15049)

```diff
-       textureInfo: [cs, `${ss}_top`, Es],
+       textureInfo: [Vr, `${rr}_top`, Zr],
```

#### 1424. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15052-L15054` → after: `L15052-L15054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15052-L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15052-L15054) · [Before (L15052-L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15052-L15054)

```diff
-     const Ks = Gs && ws.backRuns ? rc(`${ss}_back`) : `${ss}_back`,
-       bs = [1, 2, 3, 4].map((ws => `${ss}_top[rot[${ws}`)),
-       os = [null !== (ns = ws.front) && void 0 !== ns ? ns : `${ss}_front`, cs, ...bs, Es, Ks];
+     const dr = or && Wr.backRuns ? LV(`${rr}_back`) : `${rr}_back`,
+       Rr = [1, 2, 3, 4].map((Wr => `${rr}_top[rot[${Wr}`)),
+       gr = [null !== (xr = Wr.front) && void 0 !== xr ? xr : `${rr}_front`, Vr, ...Rr, Zr, dr];
```

#### 1425. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15056` → after: `L15056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15056) · [Before (L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15056)

```diff
-       const ws = Gs ? rc(`${ss}_side_flip`) : `${ss}_side_flip`;
+       const Wr = or ? LV(`${rr}_side_flip`) : `${rr}_side_flip`;
```

#### 1426. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15071` → after: `L15071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15071) · [Before (L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15071)

```diff
-         translationKey: `item:${ss}`
+         translationKey: `item:${rr}`
```

#### 1427. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15074` → after: `L15074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15074) · [Before (L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15074)

```diff
-         translationKey: `item:${ss}Description`
+         translationKey: `item:${rr}Description`
```

#### 1428. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15093` → after: `L15093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15093) · [Before (L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15093)

```diff
-       rootMetaDesc: `${ss}|meta|rot1`
+       rootMetaDesc: `${rr}|meta|rot1`
```

#### 1429. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15104` → after: `L15104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15104) · [Before (L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15104)

```diff
-       Ks[`${ss}|meta|rot${ns+1}|Running`] = {
+       dr[`${rr}|meta|rot${xr+1}|Running`] = {
```

#### 1430. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15107` → after: `L15107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15107) · [Before (L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15107)

```diff
-         LP: us
+         RU: mr
```

#### 1431. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15120` → after: `L15120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15120) · [Before (L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15120)

```diff
-     return null !== Gs ? `${ss}|meta|rot${ws}|${Gs}` : 1 === ws ? ss : `${ss}|meta|rot${ws}`
+     return null !== or ? `${rr}|meta|rot${Wr}|${or}` : 1 === Wr ? rr : `${rr}|meta|rot${Wr}`
```

#### 1432. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15122` → after: `L15122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15122) · [Before (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15122)

```diff
-   KG.z, KG.z;
+   Vo.t, Vo.t;
```

#### 1433. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15124` → after: `L15124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15124) · [Before (L15124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15124)

```diff
-     Hc = (0, CG.g)([
+     OV = (0, po.c)([
```

#### 1434. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15134` → after: `L15134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15134) · [Before (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15134)

```diff
-         translationKey: `item:${ss}`
+         translationKey: `item:${rr}`
```

#### 1435. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15137` → after: `L15137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15137) · [Before (L15137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15137)

```diff
-         translationKey: `item:${ss}Description`
+         translationKey: `item:${rr}Description`
```

#### 1436. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15145` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15145) · [Before (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15145)

```diff
-       tq: Hc,
+       dU: OV,
```

#### 1437. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15161` → after: `L15161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15161) · [Before (L15161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15161)

```diff
-       rootMetaDesc: `${ss}|meta|rot1`
+       rootMetaDesc: `${rr}|meta|rot1`
```

#### 1438. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15163` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15163) · [Before (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15163)

```diff
-     for (let Es = 1; Es <= 4; Es++) cs[1 === Es ? ss : `${ss}|meta|rot${Es}`].surfaceVelocity = hc(Es, ns);
+     for (let Zr = 1; Zr <= 4; Zr++) Vr[1 === Zr ? rr : `${rr}|meta|rot${Zr}`].surfaceVelocity = hV(Zr, xr);
```

#### 1439. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15171` → after: `L15171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15171) · [Before (L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15171)

```diff
-       const Ks = `${Gs}_${"turnLeft"===Es?"turn_left":"turn_right"}`;
+       const dr = `${or}_${"turnLeft"===Zr?"turn_left":"turn_right"}`;
```

#### 1440. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15186` → after: `L15186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15186) · [Before (L15186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15186)

```diff
-           translationKey: `item:${ws}`
+           translationKey: `item:${Wr}`
```

#### 1441. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15189` → after: `L15189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15189) · [Before (L15189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15189)

```diff
-           translationKey: `item:${ws}Description`
+           translationKey: `item:${Wr}Description`
```

#### 1442. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15192` → after: `L15192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15192) · [Before (L15192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15192)

```diff
-         textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((ws => `${ss}[rot[${ws}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
+         textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((Wr => `${rr}[rot[${Wr}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
```

#### 1443. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15199` → after: `L15199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15199) · [Before (L15199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15199)

```diff
-         rootMetaDesc: `${ss}|meta|rot1`
+         rootMetaDesc: `${rr}|meta|rot1`
```

#### 1444. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15202` → after: `L15202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15202) · [Before (L15202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15202)

```diff
-       us[`${ss}|meta|rot${ns+1}|exit`] = {
+       mr[`${rr}|meta|rot${xr+1}|exit`] = {
```

#### 1445. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15212` → after: `L15212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15212) · [Before (L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15212)

```diff
-         translationKey: `item:${ws}`
+         translationKey: `item:${Wr}`
```

#### 1446. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15215` → after: `L15215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15215) · [Before (L15215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15215)

```diff
-         translationKey: `item:${ws}Description`
+         translationKey: `item:${Wr}Description`
```

#### 1447. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15218` → after: `L15218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15218) · [Before (L15218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15218)

```diff
-       textureInfo: [`${Gs}_top`, `${Gs}_side`, "conveyor_belt_bottom"],
+       textureInfo: [`${or}_top`, `${or}_side`, "conveyor_belt_bottom"],
```

#### 1448. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15243` → after: `L15243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15243) · [Before (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15243)

```diff
-       LP: Gs,
+       RU: or,
```

#### 1449. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15251` → after: `L15251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15251) · [Before (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15251)

```diff
-         translationKey: `item:${ws}`
+         translationKey: `item:${Wr}`
```

#### 1450. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15254` → after: `L15254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15254) · [Before (L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15254)

```diff
-         translationKey: `item:${ws}Description`
+         translationKey: `item:${Wr}Description`
```

#### 1451. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15257` → after: `L15257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15257) · [Before (L15257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15257)

```diff
-       textureInfo: [`${Gs}_side`, `${Gs}_top`],
+       textureInfo: [`${or}_side`, `${or}_top`],
```

#### 1452. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15271` → after: `L15271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15271) · [Before (L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15271)

```diff
-         translationKey: `item:${ws}`
+         translationKey: `item:${Wr}`
```

#### 1453. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15274` → after: `L15274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15274) · [Before (L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15274)

```diff
-         translationKey: `item:${ws}Description`
+         translationKey: `item:${Wr}Description`
```

#### 1454. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15277` → after: `L15277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15277) · [Before (L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15277)

```diff
-       textureInfo: [`${Gs}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${Gs}_side`],
+       textureInfo: [`${or}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${or}_side`],
```

#### 1455. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15292) · [Before (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15292)

```diff
-         translationKey: `item:${ws}`
+         translationKey: `item:${Wr}`
```

#### 1456. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15295` → after: `L15295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15295) · [Before (L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15295)

```diff
-         translationKey: `item:${ws}Description`
+         translationKey: `item:${Wr}Description`
```

#### 1457. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15304` → after: `L15304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15304) · [Before (L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15304)

```diff
-         LP: us
+         RU: mr
```

#### 1458. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15319) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15319)

```diff
-       underside: `${ss}_bottom`,
+       underside: `${rr}_bottom`,
```

#### 1459. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15329-L15330` → after: `L15329-L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15329-L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15329-L15330) · [Before (L15329-L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15329-L15330)

```diff
-     const us = "cryo" === ss ? Ac : Xc;
-     return Gs || 0 !== ws ? `${us}|meta|conn|${wE(ws)}${Gs?"|Full":""}` : us
+     const mr = "cryo" === rr ? YV : TV;
+     return or || 0 !== Wr ? `${mr}|meta|conn|${PV(Wr)}${or?"|Full":""}` : mr
```

#### 1460. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15335` → after: `L15335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15335) · [Before (L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15335)

```diff
-     return 0 === ss ? ic : `${ic}|meta|rot1|Fill${ss}`
+     return 0 === rr ? yV : `${yV}|meta|rot1|Fill${rr}`
```

#### 1461. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15346` → after: `L15346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15346) · [Before (L15346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15346)

```diff
-           translationKey: `item:${Gs}`
+           translationKey: `item:${or}`
```

#### 1462. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15366` → after: `L15366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15366) · [Before (L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15366)

```diff
-         blockModel: `${us}_${wE(Ks)}`,
+         blockModel: `${mr}_${PV(dr)}`,
```

#### 1463. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15368` → after: `L15368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15368) · [Before (L15368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15368)

```diff
-           rootMetaDesc: `${Gs}|meta|conn|none`
+           rootMetaDesc: `${or}|meta|conn|none`
```

#### 1464. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15390` → after: `L15390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15390) · [Before (L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15390)

```diff
-       const Gs = bE(`fluid_tank_fill${ws}`, 4, "_", 300),
+       const or = dZ(`fluid_tank_fill${Wr}`, 4, "_", 300),
```

#### 1465. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15434` → after: `L15434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15434) · [Before (L15434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15434)

```diff
-       }, ((ws, us) => `${ss}${Gs}${us}`)),
+       }, ((Wr, mr) => `${rr}${or}${mr}`)),
```

#### 1466. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15440` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15440) · [Before (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15440)

```diff
-     return [`${ss}0`, bE(ss, ws, "")]
+     return [`${rr}0`, dZ(rr, Wr, "")]
```

#### 1467. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15444` → after: `L15444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15444) · [Before (L15444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15444)

```diff
-     return [1, 2, 3, 4].map((ws => `${ss}[rot[${ws}`))
+     return [1, 2, 3, 4].map((Wr => `${rr}[rot[${Wr}`))
```

#### 1468. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15450) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15450)

```diff
-         translationKey: `item:${ss}`
+         translationKey: `item:${rr}`
```

#### 1469. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15453` → after: `L15453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15453) · [Before (L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15453)

```diff
-         translationKey: `item:${ss}Description`
+         translationKey: `item:${rr}Description`
```

#### 1470. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15482` → after: `L15482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15482) · [Before (L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15482)

```diff
-       [`${ss}|meta|rot1|${Gs}`]: {
+       [`${rr}|meta|rot1|${or}`]: {
```

#### 1471. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15492` → after: `L15492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15492) · [Before (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15492)

```diff
-       rootMetaDesc: `${ss}|meta|rot1`
+       rootMetaDesc: `${rr}|meta|rot1`
```

#### 1472. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15499) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15499)

```diff
-       ns[`${ss}|meta|rot${cs+1}|${ws}`] = {
+       xr[`${rr}|meta|rot${Vr+1}|${Wr}`] = {
```

#### 1473. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15508` → after: `L15508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15508) · [Before (L15508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15508)

```diff
-     for (let cs = 1; cs <= 4; cs++) ns[`${ss}|meta|rot${cs}|${Gs}`] = {
+     for (let Vr = 1; Vr <= 4; Vr++) xr[`${rr}|meta|rot${Vr}|${or}`] = {
```

#### 1474. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15523` → after: `L15523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15523) · [Before (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15523)

```diff
-           LP: ws
+           RU: Wr
```

#### 1475. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15529` → after: `L15529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15529) · [Before (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15529)

```diff
-         animTextures: [`${cs.texture}0`, `${cs.texture}1`],
+         animTextures: [`${Vr.texture}0`, `${Vr.texture}1`],
```

#### 1476. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15547` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15547) · [Before (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15547)

```diff
-         LP: xc
+         RU: SV
```

#### 1477. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15606` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15606) · [Before (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15606)

```diff
-       LP: [8, 3, 8]
+       RU: [8, 3, 8]
```

#### 1478. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15614` → after: `L15614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15614) · [Before (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15614)

```diff
-       LP: [2, 6, 3]
+       RU: [2, 6, 3]
```

#### 1479. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15623` → after: `L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15623) · [Before (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15623)

```diff
-       LP: [6, 10, 2]
+       RU: [6, 10, 2]
```

#### 1480. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15628` → after: `L15628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15628) · [Before (L15628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15628)

```diff
-     return UE(ss, [`${ws}_side`, `${ws}_top`], {
+     return XZ(rr, [`${Wr}_side`, `${Wr}_top`], {
```

#### 1481. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15654` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15654) · [Before (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15654)

```diff
-     return `${ss}|Flow${ws}`
+     return `${rr}|Flow${Wr}`
```

#### 1482. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15664` → after: `L15664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15664) · [Before (L15664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15664)

```diff
-     return `${ss}|Falling`
+     return `${rr}|Falling`
```

#### 1483. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15684` → after: `L15684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15684) · [Before (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15684)

```diff
-       tU: !0,
+       ES: !0,
```

#### 1484. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15688` → after: `L15688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15688) · [Before (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15688)

```diff
-         LP: [14, 8, 2]
+         RU: [14, 8, 2]
```

#### 1485. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15699` → after: `L15699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15699) · [Before (L15699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15699)

```diff
-     return `${NE} ${ss}`
+     return `${uZ} ${rr}`
```

#### 1486. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15703` → after: `L15703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15703) · [Before (L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15703)

```diff
-     return `${XE} ${ss}`
+     return `${TZ} ${rr}`
```

#### 1487. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15707` → after: `L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15707) · [Before (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15707)

```diff
-     return `${AE} ${ss}`
+     return `${YZ} ${rr}`
```

#### 1488. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15730-L15731` → after: `L15730-L15731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15730-L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15730-L15731) · [Before (L15730-L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15730-L15731)

```diff
-     if (ws.slice(us.length) !== ns) throw new Error(`${ss} and ${ws}: an animation's frames must share a rotation to bake between them`);
-     return `${Gs}~${us}~50${ns}`
+     if (Wr.slice(mr.length) !== xr) throw new Error(`${rr} and ${Wr}: an animation's frames must share a rotation to bake between them`);
+     return `${or}~${mr}~50${xr}`
```

#### 1489. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15737` → after: `L15737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15737) · [Before (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15737)

```diff
-     const Gs = null !== (ws = ss.animationInterval) && void 0 !== ws ? ws : 200,
+     const or = null !== (Wr = rr.animationInterval) && void 0 !== Wr ? Wr : 200,
```

#### 1490. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15963` → after: `L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15963) · [Before (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15963)

```diff
-       block: "Maple" === ss ? "Showcase" : `${ss} Item Pedestal`
+       block: "Maple" === rr ? "Showcase" : `${rr} Item Pedestal`
```

#### 1491. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15971` → after: `L15971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15971) · [Before (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15971)

```diff
-   const UJ = ["Red", "Green", "Blue", "Yellow"].map((ss => `${ss} Present`));
+   const Xd = ["Red", "Green", "Blue", "Yellow"].map((rr => `${rr} Present`));
```

#### 1492. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15992` → after: `L15992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R15992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L15992) · [Before (L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L15992)

```diff
-     LP: [14, 8, 11],
+     RU: [14, 8, 11],
```

#### 1493. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16019` → after: `L16019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R16019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L16019) · [Before (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L16019)

```diff
-   const qJ = (0, CG.g)([
+   const Ed = (0, po.c)([
```

#### 1494. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16323` → after: `L16323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R16323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L16323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L16323) · [Before (L16323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L16323)

```diff
-         translationKey: `item:${Xu(ss)}ConcreteStairs`
+         translationKey: `item:${ym(rr)}ConcreteStairs`
```

#### 1495. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16326` → after: `L16326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R16326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L16326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L16326) · [Before (L16326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L16326)

```diff
-       textureInfo: `${Au(ss)}_concrete`,
+       textureInfo: `${im(rr)}_concrete`,
```

#### 1496. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16330` → after: `L16330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R16330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L16330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L16330) · [Before (L16330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L16330)

```diff
-         colour: `$t(colour:${Au(ss)})`
+         colour: `$t(colour:${im(rr)})`
```

#### 1497. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16342` → after: `L16342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R16342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L16342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L16342) · [Before (L16342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L16342)

```diff
-         textureInfo: `chalk_${Au(ss)}`,
+         textureInfo: `chalk_${im(rr)}`,
```

#### 1498. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16347` → after: `L16347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R16347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L16347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L16347) · [Before (L16347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L16347)

```diff
-         colour: `$t(colour:${Au(ss)})`
+         colour: `$t(colour:${im(rr)})`
```

#### 1499. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16359` → after: `L16359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R16359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L16359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L16359) · [Before (L16359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L16359)

```diff
-         textureInfo: `chalk_bricks_${Au(ss)}`,
+         textureInfo: `chalk_bricks_${im(rr)}`,
```

#### 1500. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16987` → after: `L16987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R16987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L16987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L16987) · [Before (L16987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L16987)

```diff
-         LP: [4, 4, 0]
+         RU: [4, 4, 0]
```

#### 1501. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16997` → after: `L16997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R16997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L16997) · [Before (L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L16997)

```diff
-         LP: [0, 0, 2]
+         RU: [0, 0, 2]
```

#### 1502. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17007` → after: `L17007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R17007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L17007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L17007) · [Before (L17007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L17007)

```diff
-         LP: [1, 3, 1]
+         RU: [1, 3, 1]
```

#### 1503. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17029` → after: `L17029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R17029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L17029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L17029) · [Before (L17029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L17029)

```diff
-         LP: [2, 5, 5]
+         RU: [2, 5, 5]
```

#### 1504. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17563` → after: `L17563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R17563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L17563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L17563) · [Before (L17563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L17563)

```diff
-         LP: [14, 10, 4]
+         RU: [14, 10, 4]
```

#### 1505. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17589` → after: `L17589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R17589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L17589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L17589) · [Before (L17589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L17589)

```diff
-         LP: [14, 14, 14]
+         RU: [14, 14, 14]
```

#### 1506. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17603` → after: `L17603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R17603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L17603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L17603) · [Before (L17603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L17603)

```diff
-         tU: !0,
+         ES: !0,
```

#### 1507. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17743` → after: `L17743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R17743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L17743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L17743) · [Before (L17743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L17743)

```diff
-         LP: [5, 14, 14]
+         RU: [5, 14, 14]
```

#### 1508. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17756` → after: `L17756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R17756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L17756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L17756) · [Before (L17756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L17756)

```diff
-         LP: [15, 15, 13]
+         RU: [15, 15, 13]
```

#### 1509. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17980` → after: `L17980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R17980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L17980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L17980) · [Before (L17980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L17980)

```diff
-         LP: [8, 5, 2],
+         RU: [8, 5, 2],
```

#### 1510. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L19519` → after: `L19519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R19519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L19519) · [Before (L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L19519)

```diff
-         LP: [6, 6, 6]
+         RU: [6, 6, 6]
```

#### 1511. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L19553` → after: `L19553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R19553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L19553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L19553) · [Before (L19553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L19553)

```diff
-         LP: [9, 3, 1]
+         RU: [9, 3, 1]
```

#### 1512. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L21644` → after: `L21644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R21644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L21644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L21644) · [Before (L21644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L21644)

```diff
-         LP: [14, 10, 4]
+         RU: [14, 10, 4]
```

#### 1513. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22050` → after: `L22050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22050) · [Before (L22050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22050)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1514. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22067` → after: `L22067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22067) · [Before (L22067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22067)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1515. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22084` → after: `L22084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22084) · [Before (L22084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22084)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1516. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22101` → after: `L22101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22101) · [Before (L22101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22101)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1517. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22118` → after: `L22118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22118) · [Before (L22118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22118)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1518. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22135` → after: `L22135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22135) · [Before (L22135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22135)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1519. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22152` → after: `L22152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22152) · [Before (L22152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22152)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1520. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22169` → after: `L22169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22169) · [Before (L22169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22169)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1521. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22186` → after: `L22186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22186) · [Before (L22186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22186)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1522. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22203` → after: `L22203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22203) · [Before (L22203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22203)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1523. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22220` → after: `L22220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22220) · [Before (L22220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22220)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1524. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22237` → after: `L22237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22237) · [Before (L22237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22237)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1525. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22254` → after: `L22254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22254) · [Before (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22254)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1526. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22271` → after: `L22271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22271) · [Before (L22271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22271)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1527. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22288` → after: `L22288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22288) · [Before (L22288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22288)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1528. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22305` → after: `L22305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22305) · [Before (L22305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22305)

```diff
-         tq: qJ,
+         dU: Ed,
```

#### 1529. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22345` → after: `L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22345) · [Before (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22345)

```diff
-           [`${ss}|meta|rot2|books6`]: {
+           [`${rr}|meta|rot2|books6`]: {
```

#### 1530. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22348` → after: `L22348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22348) · [Before (L22348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22348)

```diff
-           [`${ss}|meta|rot3|books6`]: {
+           [`${rr}|meta|rot3|books6`]: {
```

#### 1531. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22351` → after: `L22351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22351) · [Before (L22351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22351)

```diff
-           [`${ss}|meta|rot4|books6`]: {
+           [`${rr}|meta|rot4|books6`]: {
```

#### 1532. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22354` → after: `L22354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22354) · [Before (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22354)

```diff
-           [`Empty ${ss}`]: Object.assign({
+           [`Empty ${rr}`]: Object.assign({
```

#### 1533. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22361` → after: `L22361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22361) · [Before (L22361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22361)

```diff
-             rootMetaDesc: `Empty ${ss}|meta|rot1|books0`
+             rootMetaDesc: `Empty ${rr}|meta|rot1|books0`
```

#### 1534. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22363` → after: `L22363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22363) · [Before (L22363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22363)

```diff
-           [`Empty ${ss}|meta|rot2|books0`]: Object.assign({
+           [`Empty ${rr}|meta|rot2|books0`]: Object.assign({
```

#### 1535. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22368` → after: `L22368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22368) · [Before (L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22368)

```diff
-           [`Empty ${ss}|meta|rot3|books0`]: Object.assign({
+           [`Empty ${rr}|meta|rot3|books0`]: Object.assign({
```

#### 1536. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22373` → after: `L22373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22373) · [Before (L22373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22373)

```diff
-           [`Empty ${ss}|meta|rot4|books0`]: Object.assign({
+           [`Empty ${rr}|meta|rot4|books0`]: Object.assign({
```

#### 1537. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22380` → after: `L22380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22380) · [Before (L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22380)

```diff
-           [`${ss}|meta|rot1|books${bs}`]: Object.assign({
+           [`${rr}|meta|rot1|books${Rr}`]: Object.assign({
```

#### 1538. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22386` → after: `L22386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22386) · [Before (L22386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22386)

```diff
-           [`${ss}|meta|rot2|books${bs}`]: Object.assign({
+           [`${rr}|meta|rot2|books${Rr}`]: Object.assign({
```

#### 1539. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22392` → after: `L22392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22392) · [Before (L22392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22392)

```diff
-           [`${ss}|meta|rot3|books${bs}`]: Object.assign({
+           [`${rr}|meta|rot3|books${Rr}`]: Object.assign({
```

#### 1540. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22398` → after: `L22398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22398) · [Before (L22398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22398)

```diff
-           [`${ss}|meta|rot4|books${bs}`]: Object.assign({
+           [`${rr}|meta|rot4|books${Rr}`]: Object.assign({
```

#### 1541. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22441` → after: `L22441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22441) · [Before (L22441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22441)

```diff
-           [`${ss}|meta|rot2|empty`]: {
+           [`${rr}|meta|rot2|empty`]: {
```

#### 1542. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22444` → after: `L22444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22444) · [Before (L22444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22444)

```diff
-           [`${ss}|meta|rot3|empty`]: {
+           [`${rr}|meta|rot3|empty`]: {
```

#### 1543. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22447` → after: `L22447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22447) · [Before (L22447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22447)

```diff
-           [`${ss}|meta|rot4|empty`]: {
+           [`${rr}|meta|rot4|empty`]: {
```

#### 1544. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22450` → after: `L22450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22450) · [Before (L22450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22450)

```diff
-           [`${ss}|meta|rot1|full`]: Object.assign({
+           [`${rr}|meta|rot1|full`]: Object.assign({
```

#### 1545. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22455` → after: `L22455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22455) · [Before (L22455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22455)

```diff
-           [`${ss}|meta|rot2|full`]: Object.assign({
+           [`${rr}|meta|rot2|full`]: Object.assign({
```

#### 1546. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22460` → after: `L22460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22460) · [Before (L22460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22460)

```diff
-           [`${ss}|meta|rot3|full`]: Object.assign({
+           [`${rr}|meta|rot3|full`]: Object.assign({
```

#### 1547. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22465` → after: `L22465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22465) · [Before (L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22465)

```diff
-           [`${ss}|meta|rot4|full`]: Object.assign({
+           [`${rr}|meta|rot4|full`]: Object.assign({
```

#### 1548. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22734-L22735` → after: `L22734-L22735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22734-L22735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22734-L22735) · [Before (L22734-L22735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22734-L22735)

```diff
-           const Gs = `${ws.toLowerCase().split(" ").join("_")}_concrete`;
-           Object.assign(ss, Bn(`${ws} Concrete Slab`, {
+           const or = `${Wr.toLowerCase().split(" ").join("_")}_concrete`;
+           Object.assign(rr, Ox(`${Wr} Concrete Slab`, {
```

#### 1549. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22737` → after: `L22737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22737) · [Before (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22737)

```diff
-               translationKey: `item:${Xu(ws)}ConcreteSlab`
+               translationKey: `item:${ym(Wr)}ConcreteSlab`
```

#### 1550. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22743-L22744` → after: `L22743-L22744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R22743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L22743-L22744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L22743-L22744) · [Before (L22743-L22744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L22743-L22744)

```diff
-             slabFullBlock: `${ws} Concrete`,
-             rootMetaDesc: `${ws} Concrete Slab|meta|rot1|bot`
+             slabFullBlock: `${Wr} Concrete`,
+             rootMetaDesc: `${Wr} Concrete Slab|meta|rot1|bot`
```

#### 1551. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23236-L23237` → after: `L23236-L23237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23236-L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23236-L23237) · [Before (L23236-L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23236-L23237)

```diff
-       ...Kc((ss => `${ss} Paintball Explosive`), {
-         textureInfo: ss => [`explosive_paint_${Au(ss)}_side`, `explosive_paint_${Au(ss)}_top`],
+       ...VV((rr => `${rr} Paintball Explosive`), {
+         textureInfo: rr => [`explosive_paint_${im(rr)}_side`, `explosive_paint_${im(rr)}_top`],
```

#### 1552. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23242-L23243` → after: `L23242-L23243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23242-L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23242-L23243) · [Before (L23242-L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23242-L23243)

```diff
-       ...Kc((ss => `${ss} Quick Paintball Explosive`), {
-         textureInfo: ss => `explosive_paint_quick_${Au(ss)}`,
+       ...VV((rr => `${rr} Quick Paintball Explosive`), {
+         textureInfo: rr => `explosive_paint_quick_${im(rr)}`,
```

#### 1553. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23247-L23248` → after: `L23247-L23248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23247-L23248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23247-L23248) · [Before (L23247-L23248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23247-L23248)

```diff
-       ...Kc((ss => `${ss} Seeking Paintball Explosive`), {
-         textureInfo: ss => `explosive_paint_seeking_${Au(ss)}`,
+       ...VV((rr => `${rr} Seeking Paintball Explosive`), {
+         textureInfo: rr => `explosive_paint_seeking_${im(rr)}`,
```

#### 1554. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23252-L23253` → after: `L23252-L23253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23252-L23253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23252-L23253) · [Before (L23252-L23253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23252-L23253)

```diff
-       ...Kc((ss => `${ss} Sticky Paintball Explosive`), {
-         textureInfo: ss => `explosive_paint_sticky_${Au(ss)}`,
+       ...VV((rr => `${rr} Sticky Paintball Explosive`), {
+         textureInfo: rr => `explosive_paint_sticky_${im(rr)}`,
```

#### 1555. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23673` → after: `L23673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23673) · [Before (L23673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23673)

```diff
-         tU: !0,
+         ES: !0,
```

#### 1556. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23676` → after: `L23676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23676) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23676)

```diff
-         LP: [14, 8, 2]
+         RU: [14, 8, 2]
```

#### 1557. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23934` → after: `L23934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23934) · [Before (L23934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23934)

```diff
-       ...Kc((ss => `Spawn Block (${ss})`), {
+       ...VV((rr => `Spawn Block (${rr})`), {
```

#### 1558. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23936` → after: `L23936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23936) · [Before (L23936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23936)

```diff
-           translationKey: `item:${Xu(ss)}SpawnBlock`
+           translationKey: `item:${ym(rr)}SpawnBlock`
```

#### 1559. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23939` → after: `L23939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23939) · [Before (L23939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23939)

```diff
-         textureInfo: ss => [`${Au(ss)}_spawn_block_top[rot[1`, `${Au(ss)}_spawn_block_top[rot[2`, `${Au(ss)}_spawn_block_top[rot[3`, `${Au(ss)}_spawn_block_top[rot[4`, `${Au(ss)}_spawn_block_side`],
+         textureInfo: rr => [`${im(rr)}_spawn_block_top[rot[1`, `${im(rr)}_spawn_block_top[rot[2`, `${im(rr)}_spawn_block_top[rot[3`, `${im(rr)}_spawn_block_top[rot[4`, `${im(rr)}_spawn_block_side`],
```

#### 1560. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23942` → after: `L23942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23942) · [Before (L23942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23942)

```diff
-         rootMetaDesc: ss => `Spawn Block (${ss})|meta|rot1`,
+         rootMetaDesc: rr => `Spawn Block (${rr})|meta|rot1`,
```

#### 1561. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23947` → after: `L23947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23947) · [Before (L23947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23947)

```diff
-       ...Kc((ss => `Spawn Block (${ss})|meta|rot2`), {
+       ...VV((rr => `Spawn Block (${rr})|meta|rot2`), {
```

#### 1562. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23949` → after: `L23949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23949) · [Before (L23949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23949)

```diff
-         textureInfo: ss => [`${Au(ss)}_spawn_block_top[rot[1`, `${Au(ss)}_spawn_block_top[rot[2`, `${Au(ss)}_spawn_block_top[rot[3`, `${Au(ss)}_spawn_block_top[rot[4`, `${Au(ss)}_spawn_block_side`],
+         textureInfo: rr => [`${im(rr)}_spawn_block_top[rot[1`, `${im(rr)}_spawn_block_top[rot[2`, `${im(rr)}_spawn_block_top[rot[3`, `${im(rr)}_spawn_block_top[rot[4`, `${im(rr)}_spawn_block_side`],
```

#### 1563. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23953` → after: `L23953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23953) · [Before (L23953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23953)

```diff
-       ...Kc((ss => `Spawn Block (${ss})|meta|rot3`), {
+       ...VV((rr => `Spawn Block (${rr})|meta|rot3`), {
```

#### 1564. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23955` → after: `L23955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23955) · [Before (L23955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23955)

```diff
-         textureInfo: ss => [`${Au(ss)}_spawn_block_top[rot[1`, `${Au(ss)}_spawn_block_top[rot[2`, `${Au(ss)}_spawn_block_top[rot[3`, `${Au(ss)}_spawn_block_top[rot[4`, `${Au(ss)}_spawn_block_side`],
+         textureInfo: rr => [`${im(rr)}_spawn_block_top[rot[1`, `${im(rr)}_spawn_block_top[rot[2`, `${im(rr)}_spawn_block_top[rot[3`, `${im(rr)}_spawn_block_top[rot[4`, `${im(rr)}_spawn_block_side`],
```

#### 1565. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23959` → after: `L23959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23959) · [Before (L23959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23959)

```diff
-       ...Kc((ss => `Spawn Block (${ss})|meta|rot4`), {
+       ...VV((rr => `Spawn Block (${rr})|meta|rot4`), {
```

#### 1566. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23961` → after: `L23961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23961) · [Before (L23961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23961)

```diff
-         textureInfo: ss => [`${Au(ss)}_spawn_block_top[rot[1`, `${Au(ss)}_spawn_block_top[rot[2`, `${Au(ss)}_spawn_block_top[rot[3`, `${Au(ss)}_spawn_block_top[rot[4`, `${Au(ss)}_spawn_block_side`],
+         textureInfo: rr => [`${im(rr)}_spawn_block_top[rot[1`, `${im(rr)}_spawn_block_top[rot[2`, `${im(rr)}_spawn_block_top[rot[3`, `${im(rr)}_spawn_block_top[rot[4`, `${im(rr)}_spawn_block_side`],
```

#### 1567. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23999` → after: `L23999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R23999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L23999) · [Before (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L23999)

```diff
-       ...Kc((ss => `Generator Spawn Block (${ss})`), {
+       ...VV((rr => `Generator Spawn Block (${rr})`), {
```

#### 1568. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24001` → after: `L24001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24001) · [Before (L24001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24001)

```diff
-           translationKey: `item:${Xu(ss)}GeneratorSpawnBlock`
+           translationKey: `item:${ym(rr)}GeneratorSpawnBlock`
```

#### 1569. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24004` → after: `L24004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24004) · [Before (L24004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24004)

```diff
-         textureInfo: ss => [`${Au(ss)}_gen_spawn_top`, `${Au(ss)}_gen_spawn_coal`, `${Au(ss)}_gen_spawn_iron`],
+         textureInfo: rr => [`${im(rr)}_gen_spawn_top`, `${im(rr)}_gen_spawn_coal`, `${im(rr)}_gen_spawn_iron`],
```

#### 1570. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24489` → after: `L24489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24489) · [Before (L24489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24489)

```diff
-         LP: [2, 0, 2]
+         RU: [2, 0, 2]
```

#### 1571. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24505` → after: `L24505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24505) · [Before (L24505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24505)

```diff
-         LP: [4, 0, 4]
+         RU: [4, 0, 4]
```

#### 1572. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24521` → after: `L24521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24521) · [Before (L24521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24521)

```diff
-         LP: [6, 0, 6]
+         RU: [6, 0, 6]
```

#### 1573. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24537` → after: `L24537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24537) · [Before (L24537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24537)

```diff
-         LP: [8, 0, 8]
+         RU: [8, 0, 8]
```

#### 1574. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24553` → after: `L24553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24553) · [Before (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24553)

```diff
-         LP: [10, 0, 10]
+         RU: [10, 0, 10]
```

#### 1575. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24668` → after: `L24668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24668) · [Before (L24668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24668)

```diff
-         LP: [7, 7, 2]
+         RU: [7, 7, 2]
```

#### 1576. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24694` → after: `L24694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24694) · [Before (L24694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24694)

```diff
-       ...Kc((ss => `${ss} Chalk`), {
+       ...VV((rr => `${rr} Chalk`), {
```

#### 1577. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24698` → after: `L24698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24698) · [Before (L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24698)

```diff
-             colour: `$t(colour:${Au(ss)})`
+             colour: `$t(colour:${im(rr)})`
```

#### 1578. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24704` → after: `L24704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24704) · [Before (L24704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24704)

```diff
-             colour: `$t(colour:${Au(ss)})`
+             colour: `$t(colour:${im(rr)})`
```

#### 1579. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24708` → after: `L24708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24708) · [Before (L24708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24708)

```diff
-         textureInfo: ss => `chalk_${Au(ss)}`,
+         textureInfo: rr => `chalk_${im(rr)}`,
```

#### 1580. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24711` → after: `L24711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24711) · [Before (L24711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24711)

```diff
-       ...Kc((ss => `${ss} Chalk Bricks`), {
+       ...VV((rr => `${rr} Chalk Bricks`), {
```

#### 1581. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24715` → after: `L24715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24715) · [Before (L24715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24715)

```diff
-             colour: `$t(colour:${Au(ss)})`
+             colour: `$t(colour:${im(rr)})`
```

#### 1582. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24721` → after: `L24721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24721) · [Before (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24721)

```diff
-             colour: `$t(colour:${Au(ss)})`
+             colour: `$t(colour:${im(rr)})`
```

#### 1583. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24725` → after: `L24725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R24725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L24725) · [Before (L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L24725)

```diff
-         textureInfo: ss => `chalk_bricks_${Au(ss)}`,
+         textureInfo: rr => `chalk_bricks_${im(rr)}`,
```

#### 1584. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25266` → after: `L25266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25266) · [Before (L25266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25266)

```diff
-         LP: bc("Black")
+         RU: dV("Black")
```

#### 1585. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25280` → after: `L25280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25280) · [Before (L25280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25280)

```diff
-         LP: bc("Blue")
+         RU: dV("Blue")
```

#### 1586. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25294` → after: `L25294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25294) · [Before (L25294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25294)

```diff
-         LP: bc("Brown")
+         RU: dV("Brown")
```

#### 1587. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25308` → after: `L25308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25308) · [Before (L25308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25308)

```diff
-         LP: bc("Cyan")
+         RU: dV("Cyan")
```

#### 1588. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25322` → after: `L25322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25322) · [Before (L25322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25322)

```diff
-         LP: bc("Gray")
+         RU: dV("Gray")
```

#### 1589. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25336` → after: `L25336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25336) · [Before (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25336)

```diff
-         LP: bc("Green")
+         RU: dV("Green")
```

#### 1590. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25350` → after: `L25350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25350) · [Before (L25350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25350)

```diff
-         LP: bc("Grey")
+         RU: dV("Grey")
```

#### 1591. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25364` → after: `L25364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25364) · [Before (L25364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25364)

```diff
-         LP: bc("Light Blue")
+         RU: dV("Light Blue")
```

#### 1592. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25378` → after: `L25378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25378) · [Before (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25378)

```diff
-         LP: bc("Light Gray")
+         RU: dV("Light Gray")
```

#### 1593. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25392` → after: `L25392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25392) · [Before (L25392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25392)

```diff
-         LP: bc("Lime")
+         RU: dV("Lime")
```

#### 1594. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25406` → after: `L25406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25406) · [Before (L25406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25406)

```diff
-         LP: bc("Magenta")
+         RU: dV("Magenta")
```

#### 1595. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25420` → after: `L25420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25420) · [Before (L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25420)

```diff
-         LP: bc("Orange")
+         RU: dV("Orange")
```

#### 1596. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25434` → after: `L25434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25434) · [Before (L25434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25434)

```diff
-         LP: bc("Pink")
+         RU: dV("Pink")
```

#### 1597. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25448` → after: `L25448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25448) · [Before (L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25448)

```diff
-         LP: bc("Purple")
+         RU: dV("Purple")
```

#### 1598. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25462` → after: `L25462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25462) · [Before (L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25462)

```diff
-         LP: bc("Red")
+         RU: dV("Red")
```

#### 1599. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25476` → after: `L25476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25476) · [Before (L25476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25476)

```diff
-         LP: bc("White")
+         RU: dV("White")
```

#### 1600. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25490` → after: `L25490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R25490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L25490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L25490) · [Before (L25490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L25490)

```diff
-         LP: bc("Yellow")
+         RU: dV("Yellow")
```

#### 1601. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L26975` → after: `L26975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R26975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L26975) · [Before (L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L26975)

```diff
-         LP: [5, 6, 8]
+         RU: [5, 6, 8]
```

#### 1602. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27595` → after: `L27595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27595) · [Before (L27595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27595)

```diff
-         LP: [14, 14, 12]
+         RU: [14, 14, 12]
```

#### 1603. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27606` → after: `L27606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27606) · [Before (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27606)

```diff
-       }((ss => `${ss} Torch`), {
+       }((rr => `${rr} Torch`), {
```

#### 1604. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27609` → after: `L27609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27609) · [Before (L27609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27609)

```diff
-         itemTexture: ss => `torch_${Au(ss)}`,
+         itemTexture: rr => `torch_${im(rr)}`,
```

#### 1605. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27617` → after: `L27617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27617) · [Before (L27617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27617)

```diff
-         blockModel: ss => `torch_${Au(ss)}`,
+         blockModel: rr => `torch_${im(rr)}`,
```

#### 1606. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27621-L27624` → after: `L27621-L27624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27621-L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27621-L27624) · [Before (L27621-L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27621-L27624)

```diff
-         rootMetaDesc: ss => `${ss} Torch|meta|rot1|bot`,
-         LP: ss => bn[ss]
-       }, (ss => `torch_wall_${Au(ss)}`)),
-       ...Kc((ss => `${ss} Neon`), {
+         rootMetaDesc: rr => `${rr} Torch|meta|rot1|bot`,
+         RU: rr => Xx[rr]
+       }, (rr => `torch_wall_${im(rr)}`)),
+       ...VV((rr => `${rr} Neon`), {
```

#### 1607. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27631` → after: `L27631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27631) · [Before (L27631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27631)

```diff
-         textureInfo: ss => `neon_${Au(ss)}`,
+         textureInfo: rr => `neon_${im(rr)}`,
```

#### 1608. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27633` → after: `L27633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27633) · [Before (L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27633)

```diff
-         LP: ss => bn[ss]
+         RU: rr => Xx[rr]
```

#### 1609. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27706` → after: `L27706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27706) · [Before (L27706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27706)

```diff
-       ...Kc((ss => `Invisible ${ss} Light`), {
+       ...VV((rr => `Invisible ${rr} Light`), {
```

#### 1610. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27716` → after: `L27716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27716) · [Before (L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27716)

```diff
-         LP: ss => bn[ss],
+         RU: rr => Xx[rr],
```

#### 1611. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27729` → after: `L27729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27729) · [Before (L27729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27729)

```diff
-         Rq: 15,
+         gU: 15,
```

#### 1612. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27818` → after: `L27818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27818) · [Before (L27818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27818)

```diff
-         LP: [8, 15, 15]
+         RU: [8, 15, 15]
```

#### 1613. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27842` → after: `L27842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27842) · [Before (L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27842)

```diff
-         LP: [8, 15, 7],
+         RU: [8, 15, 7],
```

#### 1614. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27962` → after: `L27962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27962) · [Before (L27962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27962)

```diff
-               translationKey: 1 === ws ? "item:rocketShip" : `item:rocketShipS${ws}`
+               translationKey: 1 === Wr ? "item:rocketShip" : `item:rocketShipS${Wr}`
```

#### 1615. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27976` → after: `L27976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R27976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L27976) · [Before (L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L27976)

```diff
-             blockModel: `rocket_${us}_${ws}`,
+             blockModel: `rocket_${mr}_${Wr}`,
```

#### 1616. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28053` → after: `L28053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28053) · [Before (L28053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28053)

```diff
-             rootMetaDesc: `${ns}|meta|rot1`,
+             rootMetaDesc: `${xr}|meta|rot1`,
```

#### 1617. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28152` → after: `L28152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28152) · [Before (L28152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28152)

```diff
-         LP: [10, 3, 12]
+         RU: [10, 3, 12]
```

#### 1618. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28317` → after: `L28317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28317) · [Before (L28317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28317)

```diff
-         LP: [15, 15, 13]
+         RU: [15, 15, 13]
```

#### 1619. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28333` → after: `L28333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28333) · [Before (L28333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28333)

```diff
-         tq: (0, CG.g)([
+         dU: (0, po.c)([
```

#### 1620. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28518` → after: `L28518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28518) · [Before (L28518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28518)

```diff
-         tU: !0,
+         ES: !0,
```

#### 1621. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28521` → after: `L28521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28521) · [Before (L28521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28521)

```diff
-         LP: [6, 14, 4]
+         RU: [6, 14, 4]
```

#### 1622. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28559` → after: `L28559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28559) · [Before (L28559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28559)

```diff
-               for (let cs = 1; cs <= 4; cs++) ws[`${Gs}|meta|rot${cs}|${us}|${ns}`] = {
+               for (let Vr = 1; Vr <= 4; Vr++) Wr[`${or}|meta|rot${Vr}|${mr}|${xr}`] = {
```

#### 1623. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28561` → after: `L28561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28561) · [Before (L28561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28561)

```diff
-                 tq: uu[us][ns][cs - 1]
+                 dU: om[mr][xr][Vr - 1]
```

#### 1624. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28607` → after: `L28607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28607) · [Before (L28607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28607)

```diff
-             const ws = `Noticeboard ${Gs}${us?` ${us}`:""}`;
+             const Wr = `Noticeboard ${or}${mr?` ${mr}`:""}`;
```

#### 1625. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28611` → after: `L28611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28611) · [Before (L28611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28611)

```diff
-                 translationKey: `item:${Xu(ws)}`
+                 translationKey: `item:${ym(Wr)}`
```

#### 1626. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28613` → after: `L28613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28613) · [Before (L28613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28613)

```diff
-               rootMetaDesc: `${ws}|meta|rot1`,
+               rootMetaDesc: `${Wr}|meta|rot1`,
```

#### 1627. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28624` → after: `L28624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28624) · [Before (L28624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28624)

```diff
-           const ss = `${Gs} Fence`;
+           const rr = `${or} Fence`;
```

#### 1628. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28627` → after: `L28627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28627) · [Before (L28627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28627)

```diff
-               translationKey: `item:${Xu(ss)}`
+               translationKey: `item:${ym(rr)}`
```

#### 1629. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28630-L28631` → after: `L28630-L28631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28630-L28631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28630-L28631) · [Before (L28630-L28631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28630-L28631)

```diff
-             textureInfo: `planks_${Gs.toLowerCase()}`,
-             itemTexture: `${Gs.toLowerCase()}_fence`,
+             textureInfo: `planks_${or.toLowerCase()}`,
+             itemTexture: `${or.toLowerCase()}_fence`,
```

#### 1630. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28647` → after: `L28647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28647) · [Before (L28647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28647)

```diff
-               translationKey: `item:${Xu(TG)}`
+               translationKey: `item:${ym(co)}`
```

#### 1631. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28659` → after: `L28659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28659) · [Before (L28659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28659)

```diff
-                 Ks = `${Gs}${LG[cs]}`;
+                 dr = `${or}${Mo[Vr]}`;
```

#### 1632. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28662` → after: `L28662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28662) · [Before (L28662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28662)

```diff
-                 rootMetaDesc: `${ws}|meta|rot1`,
+                 rootMetaDesc: `${Wr}|meta|rot1`,
```

#### 1633. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28680` → after: `L28680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28680) · [Before (L28680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28680)

```diff
-         hb: 9,
+         vg: 9,
```

#### 1634. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28689` → after: `L28689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28689) · [Before (L28689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28689)

```diff
-         LP: [6, 6, 6]
+         RU: [6, 6, 6]
```

#### 1635. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28700` → after: `L28700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28700) · [Before (L28700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28700)

```diff
-         hb: 9,
+         vg: 9,
```

#### 1636. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28709` → after: `L28709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28709) · [Before (L28709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28709)

```diff
-         LP: [6, 6, 6]
+         RU: [6, 6, 6]
```

#### 1637. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28720` → after: `L28720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28720) · [Before (L28720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28720)

```diff
-         hb: 9,
+         vg: 9,
```

#### 1638. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28729` → after: `L28729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28729) · [Before (L28729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28729)

```diff
-         LP: [6, 6, 0]
+         RU: [6, 6, 0]
```

#### 1639. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28740` → after: `L28740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28740) · [Before (L28740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28740)

```diff
-         hb: 9,
+         vg: 9,
```

#### 1640. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28749` → after: `L28749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28749) · [Before (L28749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28749)

```diff
-         LP: [2, 6, 6]
+         RU: [2, 6, 6]
```

#### 1641. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28760` → after: `L28760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28760) · [Before (L28760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28760)

```diff
-         hb: 9,
+         vg: 9,
```

#### 1642. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28769` → after: `L28769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28769) · [Before (L28769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28769)

```diff
-         LP: [6, 6, 6]
+         RU: [6, 6, 6]
```

#### 1643. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28774-L28775` → after: `L28774-L28775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28774-L28775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28774-L28775) · [Before (L28774-L28775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28774-L28775)

```diff
-           const ss = `${Gs} Fence Gate`,
-             us = `_${ss} Top`,
+           const rr = `${or} Fence Gate`,
+             mr = `_${rr} Top`,
```

#### 1644. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28778` → after: `L28778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28778) · [Before (L28778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28778)

```diff
-                 translationKey: `item:${Xu(ss)}`
+                 translationKey: `item:${ym(rr)}`
```

#### 1645. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28781-L28782` → after: `L28781-L28782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28781-L28782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28781-L28782) · [Before (L28781-L28782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28781-L28782)

```diff
-               textureInfo: `planks_${Gs.toLowerCase()}`,
-               itemTexture: `${Gs.toLowerCase()}_fence_gate`,
+               textureInfo: `planks_${or.toLowerCase()}`,
+               itemTexture: `${or.toLowerCase()}_fence_gate`,
```

#### 1646. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28793` → after: `L28793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28793) · [Before (L28793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28793)

```diff
-               rootMetaDesc: `${ss}|meta|rot1|closed`
+               rootMetaDesc: `${rr}|meta|rot1|closed`
```

#### 1647. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28795` → after: `L28795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28795) · [Before (L28795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28795)

```diff
-             tq: Hu(!1, Gs, cs),
+             dU: hm(!1, or, Vr),
```

#### 1648. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28805` → after: `L28805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28805) · [Before (L28805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28805)

```diff
-               rootMetaDesc: `${us}|meta|rot1|closed`
+               rootMetaDesc: `${mr}|meta|rot1|closed`
```

#### 1649. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28807` → after: `L28807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28807) · [Before (L28807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28807)

```diff
-             tq: Hu(!0, Gs, cs),
+             dU: hm(!0, or, Vr),
```

#### 1650. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28847` → after: `L28847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28847) · [Before (L28847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28847)

```diff
-             rootMetaDesc: `${Gs}|meta|rot1`,
+             rootMetaDesc: `${or}|meta|rot1`,
```

#### 1651. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28864` → after: `L28864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28864) · [Before (L28864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28864)

```diff
-         LP: [9, 15, 5]
+         RU: [9, 15, 5]
```

#### 1652. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28908` → after: `L28908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28908) · [Before (L28908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28908)

```diff
-           LP: [4, 12, 14],
+           RU: [4, 12, 14],
```

#### 1653. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28958` → after: `L28958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R28958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L28958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L28958) · [Before (L28958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L28958)

```diff
-           LP: [2, 6, 6],
+           RU: [2, 6, 6],
```

#### 1654. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29011` → after: `L29011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29011) · [Before (L29011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29011)

```diff
-           LP: [6, 6, 10],
+           RU: [6, 6, 10],
```

#### 1655. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29027` → after: `L29027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29027) · [Before (L29027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29027)

```diff
-           LP: [8, 6, 10],
+           RU: [8, 6, 10],
```

#### 1656. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29042` → after: `L29042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29042) · [Before (L29042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29042)

```diff
-           LP: [12, 10, 14],
+           RU: [12, 10, 14],
```

#### 1657. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29056` → after: `L29056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29056) · [Before (L29056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29056)

```diff
-           LP: [6, 6, 10],
+           RU: [6, 6, 10],
```

#### 1658. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29076` → after: `L29076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29076) · [Before (L29076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29076)

```diff
-           hb: 9,
+           vg: 9,
```

#### 1659. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29084` → after: `L29084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29084) · [Before (L29084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29084)

```diff
-           LP: [6, 6, 6],
+           RU: [6, 6, 6],
```

#### 1660. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29096` → after: `L29096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29096) · [Before (L29096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29096)

```diff
-           hb: 9,
+           vg: 9,
```

#### 1661. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29104` → after: `L29104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29104) · [Before (L29104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29104)

```diff
-           LP: [2, 6, 6],
+           RU: [2, 6, 6],
```

#### 1662. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29139` → after: `L29139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29139) · [Before (L29139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29139)

```diff
-         LP: [9, 3, 1]
+         RU: [9, 3, 1]
```

#### 1663. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29273` → after: `L29273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29273) · [Before (L29273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29273)

```diff
-           animTextures: [0, 1, 2, 3, 4, 5, 6, 7].map((ss => `trading_terminal_front${ss}`)),
+           animTextures: [0, 1, 2, 3, 4, 5, 6, 7].map((rr => `trading_terminal_front${rr}`)),
```

#### 1664. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29345` → after: `L29345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29345) · [Before (L29345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29345)

```diff
-             translationKey: `item:${Xu(Gs)}`
+             translationKey: `item:${ym(or)}`
```

#### 1665. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29363` → after: `L29363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29363) · [Before (L29363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29363)

```diff
-           LP: [5, 8, 1]
+           RU: [5, 8, 1]
```

#### 1666. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29397` → after: `L29397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29397) · [Before (L29397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29397)

```diff
-           LP: [5, 9, 2]
+           RU: [5, 9, 2]
```

#### 1667. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29406` → after: `L29406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29406) · [Before (L29406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29406)

```diff
-           LP: [3, 5, 1]
+           RU: [3, 5, 1]
```

#### 1668. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29416` → after: `L29416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29416) · [Before (L29416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29416)

```diff
-           LP: xc
+           RU: SV
```

#### 1669. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29434` → after: `L29434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29434) · [Before (L29434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29434)

```diff
-           LP: [4, 7, 1]
+           RU: [4, 7, 1]
```

#### 1670. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29439` → after: `L29439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29439) · [Before (L29439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29439)

```diff
-           LP: [8, 12, 13]
+           RU: [8, 12, 13]
```

#### 1671. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29444` → after: `L29444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29444) · [Before (L29444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29444)

```diff
-           LP: [5, 9, 2]
+           RU: [5, 9, 2]
```

#### 1672. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29450` → after: `L29450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29450) · [Before (L29450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29450)

```diff
-           LP: [9, 3, 9]
+           RU: [9, 3, 9]
```

#### 1673. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29473` → after: `L29473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29473) · [Before (L29473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29473)

```diff
-           LP: [8, 3, 8]
+           RU: [8, 3, 8]
```

#### 1674. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29501` → after: `L29501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29501) · [Before (L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29501)

```diff
-           LP: [4, 10, 5]
+           RU: [4, 10, 5]
```

#### 1675. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29505` → after: `L29505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29505) · [Before (L29505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29505)

```diff
-           LP: [5, 9, 2]
+           RU: [5, 9, 2]
```

#### 1676. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29511` → after: `L29511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29511) · [Before (L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29511)

```diff
-           hb: 9,
+           vg: 9,
```

#### 1677. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29516` → after: `L29516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29516) · [Before (L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29516)

```diff
-           LP: [6, 10, 2]
+           RU: [6, 10, 2]
```

#### 1678. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29523` → after: `L29523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29523) · [Before (L29523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29523)

```diff
-           LP: [2, 6, 6]
+           RU: [2, 6, 6]
```

#### 1679. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29529` → after: `L29529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29529) · [Before (L29529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29529)

```diff
-         for (const ws of ["White", "Light Grey", "Light Blue", "Cyan", "Green", "Lime", "Yellow", "Orange", "Magenta", "Red"]) ss[`INTERNAL_MESH_${ws} Directional Arrow`] = {
+         for (const Wr of ["White", "Light Grey", "Light Blue", "Cyan", "Green", "Lime", "Yellow", "Orange", "Magenta", "Red"]) rr[`INTERNAL_MESH_${Wr} Directional Arrow`] = {
```

#### 1680. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29534` → after: `L29534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29534) · [Before (L29534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29534)

```diff
-           blockModel: `${ws} Directional Arrow`,
+           blockModel: `${Wr} Directional Arrow`,
```

#### 1681. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29579` → after: `L29579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29579) · [Before (L29579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29579)

```diff
-             translationKey: `item:${Xu(ws)}`
+             translationKey: `item:${ym(Wr)}`
```

#### 1682. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29581` → after: `L29581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29581) · [Before (L29581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29581)

```diff
-           textureInfo: `${Au(ws)}_top`,
+           textureInfo: `${im(Wr)}_top`,
```

#### 1683. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29607` → after: `L29607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29607) · [Before (L29607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29607)

```diff
-           delete ss.connectedTexture, ws[(Gs = us, `${Gs}|meta|single`)] = ss
+           delete rr.connectedTexture, Wr[(or = mr, `${or}|meta|single`)] = rr
```

#### 1684. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29623` → after: `L29623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29623) · [Before (L29623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29623)

```diff
-     if (DJ > 65535) throw new Error(`block ID was ${DJ}, which is over 65535 - there is a limit of 65535 block types!`);
+     if (ld > 65535) throw new Error(`block ID was ${ld}, which is over 65535 - there is a limit of 65535 block types!`);
```

#### 1685. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29625-L29626` → after: `L29625-L29626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29625-L29626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29625-L29626) · [Before (L29625-L29626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29625-L29626)

```diff
-     if (ss.id = DJ, lJ[DJ] = ss, ss.name = eK, ss.stackable = !0, zG(lJ, ss), "door" === lJ[ss.meta.rootName].model) ss.tq = (HJ = ss.meta.rot, TJ = ss.meta.open, On[(HJ - 1 + Number(TJ)) % 4]);
-     else if ("trapdoor" === lJ[ss.meta.rootName].model) ss.tq = en(ss.meta.rot, ss.meta.open);
+     if (rr.id = ld, zd[ld] = rr, rr.name = wR, rr.stackable = !0, Ao(zd, rr), "door" === zd[rr.meta.rootName].model) rr.dU = (kd = rr.meta.rot, hd = rr.meta.open, Ax[(kd - 1 + Number(hd)) % 4]);
+     else if ("trapdoor" === zd[rr.meta.rootName].model) rr.dU = wx(rr.meta.rot, rr.meta.open);
```

#### 1686. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29629` → after: `L29629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29629) · [Before (L29629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29629)

```diff
-       ws && (ss.tq = ws)
+       Wr && (rr.dU = Wr)
```

#### 1687. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29638` → after: `L29638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29638) · [Before (L29638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29638)

```diff
-         animationInterval: null !== (eJ = ss.textureInfo.animationInterval) && void 0 !== eJ ? eJ : 200
+         animationInterval: null !== (wd = rr.textureInfo.animationInterval) && void 0 !== wd ? wd : 200
```

#### 1688. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29649` → after: `L29649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29649) · [Before (L29649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29649)

```diff
-           animationInterval: null !== (BJ = ws.animationInterval) && void 0 !== BJ ? BJ : 200
+           animationInterval: null !== (Od = Wr.animationInterval) && void 0 !== Od ? Od : 200
```

#### 1689. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29664` → after: `L29664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29664) · [Before (L29664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29664)

```diff
-     if (Math.log(ss) / Math.log(2) % 1 !== 0) throw new Error(`${eK} has ${ss} animation states, which is not a power of 2`);
+     if (Math.log(rr) / Math.log(2) % 1 !== 0) throw new Error(`${wR} has ${rr} animation states, which is not a power of 2`);
```

#### 1690. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29681` → after: `L29681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29681) · [Before (L29681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29681)

```diff
-         Gs = null !== (hJ = OJ[ws]) && void 0 !== hJ ? hJ : yJ++;
+         or = null !== (cd = Ad[Wr]) && void 0 !== cd ? cd : Qd++;
```

#### 1691. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29701` → after: `L29701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29701) · [Before (L29701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29701)

```diff
-           ns = "string" === typeof us ? us : us.animTextures[0];
+           xr = "string" === typeof mr ? mr : mr.animTextures[0];
```

#### 1692. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29711` → after: `L29711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29711) · [Before (L29711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29711)

```diff
-     tJ[eK] = null !== (RJ = tJ[ss.id]) && void 0 !== RJ ? RJ : new mG(ss)
+     Gd[wR] = null !== (td = Gd[rr.id]) && void 0 !== td ? td : new Ko(rr)
```

#### 1693. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29718` → after: `L29718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29718) · [Before (L29718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29718)

```diff
-       const ws = null !== (VJ = WJ[ss[0]]) && void 0 !== VJ ? VJ : [];
+       const Wr = null !== (Id = ed[rr[0]]) && void 0 !== Id ? Id : [];
```

#### 1694. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29964` → after: `L29964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29964) · [Before (L29964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29964)

```diff
-   if (pJ !== Object.keys(LJ).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${pJ}": ${vJ.id},\nRemember that new blocks must come after existing blocks in blockInitInfo.`);
+   if (Md !== Object.keys(vd).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${Md}": ${Jd.id},\nRemember that new blocks must come after existing blocks in blockInitInfo.`);
```

#### 1695. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29967` → after: `L29967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29967) · [Before (L29967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29967)

```diff
-     if (tJ[ws].id !== Gs) throw new Error(`${ws} id is not ${Gs}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blockMetadata.ts`)
+     if (Gd[Wr].id !== or) throw new Error(`${Wr} id is not ${or}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blockMetadata.ts`)
```

#### 1696. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29971` → after: `L29971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29971) · [Before (L29971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29971)

```diff
-     if (!tJ[ss]) throw new Error(`Missing Mob Spawner Block for mob type ${eK}: please add '...getMobSpawnerBlock("${eK}"),' to the end of blockInitInfo.ts`)
+     if (!Gd[rr]) throw new Error(`Missing Mob Spawner Block for mob type ${wR}: please add '...getMobSpawnerBlock("${wR}"),' to the end of blockInitInfo.ts`)
```

#### 1697. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29977` → after: `L29977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R29977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L29977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L29977) · [Before (L29977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L29977)

```diff
-     if (!tJ[ss]) throw new Error(`Missing Mob Painting Block for mob type ${eK}: please add '...getMobPaintingBlock("${eK}"),' to the end of blockInitInfo`)
+     if (!Gd[rr]) throw new Error(`Missing Mob Painting Block for mob type ${wR}: please add '...getMobPaintingBlock("${wR}"),' to the end of blockInitInfo`)
```

#### 1698. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30510` → after: `L30510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30510) · [Before (L30510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30510)

```diff
-       [`${ss}|meta|charging2`]: {
+       [`${rr}|meta|charging2`]: {
```

#### 1699. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30512` → after: `L30512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30512) · [Before (L30512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30512)

```diff
-         textureInfo: `${ws.textureName}_charging_2`
+         textureInfo: `${Wr.textureName}_charging_2`
```

#### 1700. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30514` → after: `L30514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30514) · [Before (L30514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30514)

```diff
-       [`${ss}|meta|charging3`]: {
+       [`${rr}|meta|charging3`]: {
```

#### 1701. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30516` → after: `L30516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30516) · [Before (L30516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30516)

```diff
-         textureInfo: `${ws.textureName}_charging_3`
+         textureInfo: `${Wr.textureName}_charging_3`
```

#### 1702. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30518` → after: `L30518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30518) · [Before (L30518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30518)

```diff
-       [`${ss}|meta|charging4`]: {
+       [`${rr}|meta|charging4`]: {
```

#### 1703. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30520` → after: `L30520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30520) · [Before (L30520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30520)

```diff
-         textureInfo: `${ws.textureName}_charging_4`
+         textureInfo: `${Wr.textureName}_charging_4`
```

#### 1704. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30531-L30532` → after: `L30531-L30532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30531-L30532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30531-L30532) · [Before (L30531-L30532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30531-L30532)

```diff
-         heldItemGlb: `${ws}_${NJ}`,
-         textureInfo: `${ws}_${NJ}`
+         heldItemGlb: `${Wr}_${Td}`,
+         textureInfo: `${Wr}_${Td}`
```

#### 1705. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30535` → after: `L30535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30535) · [Before (L30535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30535)

```diff
-     for (const ns of XJ) us[`${ss}|meta|${ns}`] = {
+     for (const xr of Yd) mr[`${rr}|meta|${xr}`] = {
```

#### 1706. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30537-L30538` → after: `L30537-L30538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30537-L30538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30537-L30538) · [Before (L30537-L30538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30537-L30538)

```diff
-       heldItemGlb: `${ws}_${ns}`,
-       textureInfo: `${ws}_${ns}`
+       heldItemGlb: `${Wr}_${xr}`,
+       textureInfo: `${Wr}_${xr}`
```

#### 1707. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30563` → after: `L30563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30563) · [Before (L30563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30563)

```diff
-       [`${ss}|RequiresAmmo`]: {
+       [`${rr}|RequiresAmmo`]: {
```

#### 1708. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30566` → after: `L30566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30566) · [Before (L30566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30566)

```diff
-         heldItemGlb: null !== (Gs = us.heldItemGlb) && void 0 !== Gs ? Gs : ss
+         heldItemGlb: null !== (or = mr.heldItemGlb) && void 0 !== or ? or : rr
```

#### 1709. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30575` → after: `L30575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30575) · [Before (L30575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30575)

```diff
-     return "" === ws ? ss : `${ss} ${ws}`
+     return "" === Wr ? rr : `${rr} ${Wr}`
```

#### 1710. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30582` → after: `L30582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30582) · [Before (L30582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30582)

```diff
-     if (!ns.includes(cs)) throw new Error(`Cannot name assets for "${GK(Gs,us)}": "${ns}" has no "${cs}" to replace`);
+     if (!xr.includes(Vr)) throw new Error(`Cannot name assets for "${rR(or,mr)}": "${xr}" has no "${Vr}" to replace`);
```

#### 1711. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30604` → after: `L30604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30604) · [Before (L30604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30604)

```diff
-       translationKey: `item:${Xu(ss)}`
+       translationKey: `item:${ym(rr)}`
```

#### 1712. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30640` → after: `L30640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30640) · [Before (L30640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30640)

```diff
-           kind: null !== (ws = JK[ss]) && void 0 !== ws ? ws : ss
+           kind: null !== (Wr = VR[rr]) && void 0 !== Wr ? Wr : rr
```

#### 1713. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30656` → after: `L30656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30656) · [Before (L30656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30656)

```diff
-     return `${ss} ${ws}`
+     return `${rr} ${Wr}`
```

#### 1714. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30663` → after: `L30663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30663) · [Before (L30663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30663)

```diff
-     return `Car Dash ${ss} Silhouette`
+     return `Car Dash ${rr} Silhouette`
```

#### 1715. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30671` → after: `L30671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30671) · [Before (L30671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30671)

```diff
-     return `INTERNAL_MESH_Dash ${ss.replace(/^Car Dash /,"")}`
+     return `INTERNAL_MESH_Dash ${rr.replace(/^Car Dash /,"")}`
```

#### 1716. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L30675` → after: `L30675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R30675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L30675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L30675) · [Before (L30675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L30675)

```diff
-     return `Car Dash Driver ${ss}`
+     return `Car Dash Driver ${rr}`
```

#### 1717. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L31209` → after: `L31209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R31209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L31209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L31209) · [Before (L31209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L31209)

```diff
-         LP: [15, 15, 15],
+         RU: [15, 15, 15],
```

#### 1718. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L31228` → after: `L31228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R31228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L31228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L31228) · [Before (L31228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L31228)

```diff
-         LP: [15, 14, 11],
+         RU: [15, 14, 11],
```

#### 1719. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L32616-L32618` → after: `L32616-L32618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R32616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L32616-L32618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L32616-L32618) · [Before (L32616-L32618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L32616-L32618)

```diff
-         const ns = `Partially Full ${ss}`,
-           cs = `Half Full ${ss}`,
-           Es = `Nearly Full ${ss}`,
+         const xr = `Partially Full ${rr}`,
+           Vr = `Half Full ${rr}`,
+           Zr = `Nearly Full ${rr}`,
```

#### 1720. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L32625` → after: `L32625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R32625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L32625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/procGenWorker.js#L32625) · [Before (L32625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/procGenWorker.js#L32625)

```diff
-             rootMetaDesc: `${ns}|meta|charging1`
+             rootMetaDesc: `${xr}|meta|charging1`
```
