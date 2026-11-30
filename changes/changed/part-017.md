# Changed — Bundle Modifications Report (Part 017 / 171)

- **Updated at**: `2026-12-01T05:29 JST`
- **Part**: `17 / 171` (**385** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (u1vbvt.471173eb → qj933q.ae719458 · continued)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (4185 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 2728. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23993-L23994` → after: `L23993-L23994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23993-L23994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L23993-L23994) · [Before (L23993-L23994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L23993-L23994)

```diff
-             const DC = CC.iZ.YlC(oC.UH);
-             null === DC.iH ? DC.mesh.rotation.set(DC.mesh.rotation.x, oC.heading, DC.mesh.rotation.z) : PC.getCulledForEntity(DC.iH, oC.UH) || PC.setRotationEuler(DC.iH, 0, oC.heading, 0)
+             const Qs = ss.YC.MTs(Ts.tV);
+             null === Qs.lV ? Qs.mesh.rotation.set(Qs.mesh.rotation.x, Ts.heading, Qs.mesh.rotation.z) : Ds.getCulledForEntity(Qs.lV, Ts.tV) || Ds.setRotationEuler(Qs.lV, 0, Ts.heading, 0)
```

#### 2729. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24002-L24003` → after: `L24002-L24003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24002-L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24002-L24003) · [Before (L24002-L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24002-L24003)

```diff
-       const aC = CC.iZ.getState(DC, "autoRotate");
-       aC && (null === (oC = CC.iZ.YlC(DC)) || void 0 === oC ? void 0 : oC.iH) === lC && CC.wc.kH.setRotationEuler(lC, 0, aC.heading, 0)
+       const ws = ss.YC.getState(Qs, "autoRotate");
+       ws && (null === (Ts = ss.YC.MTs(Qs)) || void 0 === Ts ? void 0 : Ts.lV) === fs && ss.jH.KV.setRotationEuler(fs, 0, ws.heading, 0)
```

#### 2730. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24006` → after: `L24006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24006) · [Before (L24006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24006)

```diff
-   40956: (CC, DC, lC) => {
+   40906: (ss, Qs, fs) => {
```

#### 2731. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24010` → after: `L24010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24010) · [Before (L24010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24010)

```diff
-     var oC = lC(393),
+     var Ts = fs(363),
```

#### 2732. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24012` → after: `L24012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24012) · [Before (L24012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24012)

```diff
-       PC = lC(39431);
+       Ds = fs(39326);
```

#### 2733. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24024-L24026` → after: `L24024-L24026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24024-L24026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24024-L24026) · [Before (L24024-L24026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24024-L24026)

```diff
-         bZ: function(CC, DC) {},
-         VJ: function(CC) {},
-         xZ: function(DC, lC) {
+         zC: function(ss, Qs) {},
+         Bx: function(ss) {},
+         gC: function(Qs, fs) {
```

#### 2734. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24030` → after: `L24030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24030) · [Before (L24030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24030)

```diff
-               oC.onEnd(), CC.iZ.deleteEntity(oC.UH);
+               Ts.onEnd(), ss.YC.deleteEntity(Ts.tV);
```

#### 2735. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24034` → after: `L24034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24034) · [Before (L24034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24034)

```diff
-             const lC = CC.iZ.ZE(oC.UH);
+             const fs = ss.YC.oN(Ts.tV);
```

#### 2736. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24036-L24037` → after: `L24036-L24037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24036-L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24036-L24037) · [Before (L24036-L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24036-L24037)

```diff
-             CC.iZ.setPosition(oC.UH, lC);
-             const AC = CC.iZ.YlC(oC.UH);
+             ss.YC.setPosition(Ts.tV, fs);
+             const Ks = ss.YC.MTs(Ts.tV);
```

#### 2737. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24040` → after: `L24040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24040) · [Before (L24040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24040)

```diff
-                 [lC, aC, KC] = CC.iZ.F_(oC.UH),
+                 [fs, ws, ls] = ss.YC.O4(Ts.tV),
```

#### 2738. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24042` → after: `L24042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24042) · [Before (L24042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24042)

```diff
-               (0, PC.j)(DC, lC + LC - DC.position.x, aC + vC - DC.position.y, KC + bC - DC.position.z), oC._updatedLookAt = !0
+               (0, Ds.r)(Qs, fs + Fs - Qs.position.x, ws + vs - Qs.position.y, ls + Us - Qs.position.z), Ts._updatedLookAt = !0
```

#### 2739. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24049` → after: `L24049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24049) · [Before (L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24049)

```diff
-   40959: (CC, DC, lC) => {
+   40912: (ss, Qs, fs) => {
```

#### 2740. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24053-L24058` → after: `L24053-L24058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24053-L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24053-L24058) · [Before (L24053-L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24053-L24058)

```diff
-     var oC, aC, PC, AC, KC, LC, vC, bC, cC, hC = lC(393),
-       kC = lC.n(hC),
-       QC = lC(39965),
-       rC = lC(40962),
-       yC = lC(39840),
-       iC = lC(1355);
+     var Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as = fs(363),
+       Bs = fs.n(as),
+       Os = fs(39877),
+       As = fs(40919),
+       Ms = fs(39754),
+       ys = fs(1303);
```

#### 2741. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24071-L24073` → after: `L24071-L24073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24071-L24073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24071-L24073) · [Before (L24071-L24073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24071-L24073)

```diff
-         VJ: function(CC, DC) {},
-         xZ: function(DC, lC) {
-           for (const oC of lC) oC.UH === CC.GV && (oC.targetRotationOffset[0] = oC.frontFacing ? Math.PI : 0, oC.targetRotationOffset[1] = 0, oC.targetRotationOffset[2] = oC.frontFacing ? Math.PI : 0, oC.shakeTime > 0 && (oC.targetRotationOffset[0] += .2 * oC.shakePower * Math.co … [truncated]
+         Bx: function(ss, Qs) {},
+         gC: function(Qs, fs) {
+           for (const Ts of fs) Ts.tV === ss.qm && (Ts.targetRotationOffset[0] = Ts.frontFacing ? Math.PI : 0, Ts.targetRotationOffset[1] = 0, Ts.targetRotationOffset[2] = Ts.frontFacing ? Math.PI : 0, Ts.shakeTime > 0 && (Ts.targetRotationOffset[0] += .2 * Ts.shakePower * Math.co … [truncated]
```

#### 2742. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24077` → after: `L24077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24077) · [Before (L24077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24077)

```diff
-     const RC = [238, 0, 1, 8, "c", "a", "i", "g", "e", 6, 4, 255, "length", 208, 121, "undefined", void 0, "b", 177, 186, 63, "fromCodePoint", 7, 12, "push", 123, 14, 58, 141, 204, 91, 5, 8191, 88, 13, "d", 215, "h", 78, 9, 3, 83, 201, 82, 213, 97, 108, 199, 52, 127, 128, 203, !1 … [truncated]
+     const ns = [0, 1, 8, 255, "length", "d", "e", "f", "c", 178, "undefined", void 0, 133, 53, 2, 63, 6, "fromCodePoint", 7, 12, "push", "a", 3, 157, 156, 122, 91, 5, 36, 8191, 88, 13, 14, 221, 236, 217, "b", 219, 152, 4, 229, "h", 188, "g", 176, 18, 116, 191, 169, 24, 11, 9, "j" … [truncated]
```

#### 2743. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24080-L24083` → after: `L24080-L24085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24080-L24085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24080-L24085) · [Before (L24080-L24083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24080-L24083)

```diff
-       return CC[RC[12]] = RC[2], typeof oC[CC[RC[1]]] === RC[15] ? oC[CC[RC[1]]] = function(...CC) {
-         for (wC(CC[RC[12]] = RC[2], CC[RC[5]] = ').&;fOnWu>Smvc=6Dj9t2yY<5gLPA7,V/h^_`8Ip@MJ[%FR]XCo"T!U0HQ?e(|$N3:}*lEqz1bs#wZKB+di{x4rG~ka', CC[RC[0]] = "" + (CC[RC[1]] || ""), CC[RC[4]] = CC[RC[0]].length, CC[RC[10]] = [], CC[RC[8]] = RC[1], CC[RC[9]] = RC[1], CC[RC[7]] = -RC[ … [truncated]
-           if (CC[RC[6]] = CC[RC[5]].indexOf(CC[RC[0]][CC[RC[3]]]), CC[RC[6]] !== -RC[2])
-             if (CC[RC[7]] < RC[1]) CC[RC[7]] = CC[RC[6]];
+       return ss[ns[4]] = ns[1], typeof Ts[ss[ns[0]]] === ns[10] ? Ts[ss[ns[0]]] = function(ss) {
+         var Qs, fs, Ts, ws, Ds, Ks, ls;
+         for (ks(Qs = "" + (ss || ""), fs = Qs.length, Ts = [], ws = ns[0], Ds = ns[0], Ks = -ns[1]), ls = ns[0]; ls < fs; ls++) {
+           var Fs = '8`JwV,A^(QvT:[r7kuB1g3}Fx<ai~X6|.4?y=l/@E9K{CSsZcp$efIRho]2Nd%5!D#O)"H;Y+*PntW0m&jLU_zG>Mbq'.indexOf(Qs[ls]);
+           if (Fs !== -ns[1])
+             if (Ks < ns[0]) Ks = Fs;
```

#### 2744. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24085` → after: `L24087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24087) · [Before (L24085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24085)

```diff
-               wC(CC[RC[7]] += CC[RC[6]] * RC[30], CC[RC[8]] |= CC[RC[7]] << CC[RC[9]], CC[RC[9]] += (CC[RC[7]] & RC[32]) > RC[33] ? RC[34] : RC[26]);
+               ks(Ks += Fs * ns[26], ws |= Ks << Ds, Ds += (Ks & ns[29]) > ns[30] ? ns[31] : ns[32]);
```

#### 2745. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24087-L24091` → after: `L24089-L24099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24089-L24099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24089-L24099) · [Before (L24087-L24091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24087-L24091)

```diff
-                 wC(CC[RC[10]].push(CC[RC[8]] & RC[11]), CC[RC[8]] >>= RC[3], CC[RC[9]] -= RC[3])
-               } while (CC[RC[9]] > RC[22]);
-               CC[RC[7]] = -RC[2]
-             } return CC[RC[7]] > -RC[2] && CC[RC[10]].push((CC[RC[8]] | CC[RC[7]] << CC[RC[9]]) & RC[11]), xC(CC[RC[10]])
-       }(aC[CC[RC[1]]]) : oC[CC[RC[1]]]
+                 ks(Ts.push(ws & ns[3]), ws >>= ns[2], Ds -= ns[2])
+               } while (Ds > ns[18]);
+               Ks = -ns[1]
+             }
+         }
+         return Ks > -ns[1] && Ts.push((ws | Ks << Ds) & ns[3]), cs(Ts)
+       }(ws[ss[ns[0]]]) : Ts[ss[ns[0]]]
+     }
+ 
+     function cs(...ss) {
+       return ss[ns[4]] = ns[1], typeof Ks !== ns[10] && Ks ? (new Ks).decode(new ls(ss[ns[0]])) : typeof Fs !== ns[10] && Fs ? Fs.from(ss[ns[0]]).toString("utf-8") : Hs(ss[ns[0]])
```

#### 2746. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24095` → after: `L24103-L24116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24103-L24116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24103-L24116) · [Before (L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24095)

```diff
-       return CC[RC[12]] = RC[2], typeof AC !== RC[15] && AC ? (new AC).decode(new KC(CC[RC[1]])) : typeof LC !== RC[15] && LC ? LC.from(CC[RC[1]]).toString("utf-8") : cC(CC[RC[1]])
+       if (ss[ns[4]] = ns[22], ss[ns[0]] === function(ss) {
+           return typeof Ts[ss] === ns[10] ? Ts[ss] = function(...ss) {
+             for (ks(ss[ns[4]] = ns[1], ss[ns[1]] = '#/[%=(1^_8~&6,u9*xypeL2@GMtv$RmTrAbZ`<NOhHzlqY|UnSw]Co5)QjI!DsiK;gE"3fP{:Wa40BcJ}?V+X.7dF>k', ss[-ns[23]] = "" + (ss[ns[0]] || ""), ss[ns[22]] = ss[-ns[23]].length, ss[-ns[33]] = [], ss[ns[27]] = ns[0], ss[-ns[28]] = ns[0], ss[n … [truncated]
+               if (ss[-ns[25]] = ss[ns[1]].indexOf(ss[-ns[23]][ss[ns[24]]]), ss[-ns[25]] !== -ns[1])
+                 if (ss[ns[18]] < ns[0]) ss[ns[18]] = ss[-ns[25]];
+                 else {
+                   ks(ss[ns[18]] += ss[-ns[25]] * ns[26], ss[ns[27]] |= ss[ns[18]] << ss[-ns[28]], ss[-ns[28]] += (ss[ns[18]] & ns[29]) > ns[30] ? ns[31] : ns[32]);
+                   do {
+                     ks(ss[-ns[33]].push(ss[ns[27]] & ns[3]), ss[ns[27]] >>= ns[2], ss[-ns[28]] -= ns[2])
+                   } while (ss[-ns[28]] > ns[18]);
+                   ss[ns[18]] = -ns[1]
+                 } return ss[ns[18]] > -ns[1] && ss[-ns[33]].push((ss[ns[27]] | ss[ns[18]] << ss[-ns[28]]) & ns[3]), cs(ss[-ns[33]])
+           }(ws[ss]) : Ts[ss]
+         }(ns[85]) + ns[68]) return ss[ns[1]] + ss[ns[14]]
```

#### 2747. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24103-L24104` → after: `L24124-L24125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24124-L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24124-L24125) · [Before (L24103-L24104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24103-L24104)

```diff
-     wC(oC = {}, aC = ['|bYWLTE7)([XAPp9L>3n}!U9">~s5z|jZ8wO?q15f', '">&P/+lnA=|=CXe<rXfs9{p.R6{N_I=', "TnM,+$Yu:Q|=.", "H$EA/UV7d9hwl1g7^UZA)1.g4cSXAPWt3@>U.xj]p2{s<P)5D[MP?!l+|m", "0lhUk4Y&SeA:/zY^E<Vw0B:.]Hi6=O", "1nrWN(<Wj9`^366", "onyS@_0<N9a`p&4P%2qTn`{7Bun?5]ngS.", "}lVTxFx … [truncated]
-       wC(CC[RC[12]] = RC[1], CC[RC[5]] = [function() {
+     ks(Ts = {}, ws = ["ZR#(wP@ZlRV+^igidcXf@La=+gpxcNY<zKhQ:Gf6BQa#zx8x4E!Ve2UmvgFm8", "MT`i3E.GCo?xi$fE=].e15|X%IxuA%]~6:+Ac;u^f[f", "betIosM?x#~m:iq})wE*zS$J", "k7`iL5fBwRPVOpgE9c5ptUbF$!vws<W1USl|)s5xZoO&SlD6s{>V", "f#ceP$O:47UW?[:<Be_WN+A2*2]<WV", "t|o*5@A=uOfx_w!KpYmQLSsEM[Q … [truncated]
+       ks(ss[ns[4]] = ns[0], ss[ns[8]] = [function() {
```

#### 2748. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24112` → after: `L24133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24133) · [Before (L24112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24112)

```diff
-       }], CC[RC[2]] = RC[16], CC[RC[4]] = []);
+       }], ss[ns[5]] = ns[11], ss[ns[6]] = []);
```

#### 2749. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24114` → after: `L24135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24135) · [Before (L24114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24114)

```diff
-         wC(CC[RC[2]] = Object, CC[RC[4]][RC[24]]("".__proto__.constructor.name))
+         ks(ss[ns[5]] = Object, ss[ns[6]][ns[20]]("".__proto__.constructor.name))
```

#### 2750. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24116-L24119` → after: `L24137-L24140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24137-L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24137-L24140) · [Before (L24116-L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24116-L24119)

```diff
-       CC: for (CC[-RC[13]] = RC[1]; CC[-RC[13]] < CC[RC[5]][RC[12]]; CC[-RC[13]]++) try {
-         for (CC[RC[2]] = CC[RC[5]][CC[-RC[13]]](), CC[-RC[14]] = RC[1]; CC[-RC[14]] < CC[RC[4]][RC[12]]; CC[-RC[14]]++)
-           if (typeof CC[RC[2]][CC[RC[4]][CC[-RC[14]]]] === RC[15]) continue CC;
-         return CC[RC[2]]
+       ss: for (ss[ns[7]] = ns[0]; ss[ns[7]] < ss[ns[8]][ns[4]]; ss[ns[7]]++) try {
+         for (ss[ns[5]] = ss[ns[8]][ss[ns[7]]](), ss[-ns[9]] = ns[0]; ss[-ns[9]] < ss[ns[6]][ns[4]]; ss[-ns[9]]++)
+           if (typeof ss[ns[5]][ss[ns[6]][ss[-ns[9]]]] === ns[10]) continue ss;
+         return ss[ns[5]]
```

#### 2751. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24121-L24123` → after: `L24142-L24144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24142-L24144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24142-L24144) · [Before (L24121-L24123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24121-L24123)

```diff
-       return CC[RC[2]] || this
-     }() || {}, AC = PC.TextDecoder, KC = PC.Uint8Array, LC = PC.Yb, vC = PC.String || String, bC = PC.Array || Array, cC = function(...CC) {
-       return wC(CC[RC[12]] = RC[1], CC[RC[5]] = new bC(RC[50]), CC[RC[17]] = vC[RC[21]] || vC.fromCharCode, CC[RC[18]] = []),
+       return ss[ns[5]] || this
+     }() || {}, Ks = Ds.TextDecoder, ls = Ds.Uint8Array, Fs = Ds.SU, vs = Ds.String || String, Us = Ds.Array || Array, Hs = function(...ss) {
+       return ks(ss[ns[4]] = ns[0], ss[ns[21]] = new Us(ns[54]), ss[ns[1]] = vs[ns[17]] || vs.fromCharCode, ss[ns[12]] = []),
```

#### 2752. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24125-L24126` → after: `L24146-L24147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24146-L24147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24146-L24147) · [Before (L24125-L24126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24125-L24126)

```diff
-           for (wC(DC[RC[12]] = RC[2], DC[RC[2]] = RC[16], DC[RC[17]] = RC[16], DC[RC[4]] = DC[RC[1]][RC[12]], CC[RC[18]][RC[12]] = RC[1]), DC[-RC[19]] = RC[1]; DC[-RC[19]] < DC[RC[4]];) wC(DC[RC[17]] = DC[RC[1]][DC[-RC[19]]++], DC[RC[17]] <= RC[49] ? DC[RC[2]] = DC[RC[17]] : DC[R … [truncated]
-           return CC[RC[18]].join("")
+           for (ks(Qs[ns[4]] = ns[1], Qs[ns[1]] = ns[11], Qs[ns[14]] = ns[11], Qs[ns[8]] = Qs[ns[0]][ns[4]], ss[ns[12]][ns[4]] = ns[0]), Qs[ns[13]] = ns[0]; Qs[ns[13]] < Qs[ns[8]];) ks(Qs[ns[14]] = Qs[ns[0]][Qs[ns[13]]++], Qs[ns[14]] <= ns[53] ? Qs[ns[1]] = Qs[ns[14]] : Qs[ns[14]] … [truncated]
+           return ss[ns[12]].join("")
```

#### 2753. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24129` → after: `L24150-L24194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24150-L24194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24150-L24194) · [Before (L24129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24129)

```diff
-       CC[RC[12]] = RC[1]
+       ss[ns[4]] = ns[0];
+       const Qs = require("big-integer");
+       ks(ss[ns[35]] = class {
+         static randomPrime(ss) {
+           const fs = Qs.one.shiftLeft(ss - ns[1]),
+             Ts = Qs.one.shiftLeft(ss).prev();
+           for (;;) {
+             let ss = Qs.randBetween(fs, Ts);
+             if (ss.isProbablePrime(ns[70])) return ss
+           }
+         }
+         static generate(ss) {
+           const fs = Qs(65537);
+           let Ts, ws, Ds;
+           do {
+             ks(Ts = this.randomPrime(ss / ns[14]), ws = this.randomPrime(ss / ns[14]), Ds = Qs.lcm(Ts.prev(), ws.prev()))
+ ... (29 more added lines; see GitHub link above)
```

#### 2754. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24132-L24135` → after: `L24197-L24200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24197-L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24197-L24200) · [Before (L24132-L24135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24132-L24135)

```diff
-         return CC[RC[12]] = RC[2], typeof oC[CC[RC[1]]] === RC[15] ? oC[CC[RC[1]]] = function(...CC) {
-           for (wC(CC[RC[12]] = RC[2], CC[RC[5]] = '0GFnmJpERPojDbSKhlfskqiXNUMcYQIHv;AaB@%C&[u58!+y`w{74<")L,ge}d#Wx/t(6_ZO*:rTVz|>=3]?9^2$.1~', CC[RC[17]] = "" + (CC[RC[1]] || ""), CC[RC[4]] = CC[RC[17]].length, CC[RC[10]] = [], CC[-RC[47]] = RC[1], CC[RC[48]] = RC[1], CC[RC[22] … [truncated]
-             if (CC[-RC[46]] = CC[RC[5]].indexOf(CC[RC[17]][CC[RC[45]]]), CC[-RC[46]] !== -RC[2])
-               if (CC[RC[22]] < RC[1]) CC[RC[22]] = CC[-RC[46]];
+         return ss[ns[4]] = ns[1], typeof Ts[ss[ns[0]]] === ns[10] ? Ts[ss[ns[0]]] = function(...ss) {
+           for (ks(ss[ns[4]] = ns[1], ss[ns[1]] = '`oGpcnLikPChXIBgQ09JaVMA)m^Ed7?/w_eZD4$v<N,qu1]6.W~;*2T&"fx=[U!ySY>zs{rlb+3K|F5}:j@#RHO(%8t', ss[ns[14]] = "" + (ss[ns[0]] || ""), ss[ns[42]] = ss[ns[14]].length, ss[ns[39]] = [], ss[-ns[44]] = ns[0], ss[ns[16]] = ns[0], ss[ns[43] … [truncated]
+             if (ss[-ns[23]] = ss[ns[1]].indexOf(ss[ns[14]][ss[ns[41]]]), ss[-ns[23]] !== -ns[1])
+               if (ss[ns[43]] < ns[0]) ss[ns[43]] = ss[-ns[23]];
```

#### 2755. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24137` → after: `L24202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24202) · [Before (L24137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24137)

```diff
-                 wC(CC[RC[22]] += CC[-RC[46]] * RC[30], CC[-RC[47]] |= CC[RC[22]] << CC[RC[48]], CC[RC[48]] += (CC[RC[22]] & RC[32]) > RC[33] ? RC[34] : RC[26]);
+                 ks(ss[ns[43]] += ss[-ns[23]] * ns[26], ss[-ns[44]] |= ss[ns[43]] << ss[ns[16]], ss[ns[16]] += (ss[ns[43]] & ns[29]) > ns[30] ? ns[31] : ns[32]);
```

#### 2756. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24139-L24152` → after: `L24204-L24225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24204-L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24204-L24225) · [Before (L24139-L24152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24139-L24152)

```diff
-                   wC(CC[RC[10]].push(CC[-RC[47]] & RC[11]), CC[-RC[47]] >>= RC[3], CC[RC[48]] -= RC[3])
-                 } while (CC[RC[48]] > RC[22]);
-                 CC[RC[22]] = -RC[2]
-               } return CC[RC[22]] > -RC[2] && CC[RC[10]].push((CC[-RC[47]] | CC[RC[22]] << CC[RC[48]]) & RC[11]), xC(CC[RC[10]])
-         }(aC[CC[RC[1]]]) : oC[CC[RC[1]]]
-       }
-       const DC = Date[EC(124)]() < new Date(EC(125) + EC(126) + CC(RC[49]) + "0Z")[CC(RC[50]) + RC[8]](),
-         lC = CC(129) + CC(130) + CC(131),
-         PC = CC(132) + "I=",
-         AC = CC(133) + "s=",
-         KC = CC(134) + CC(135),
-         LC = CC(136) + CC(137),
-         vC = CC(RC[61]) + "Zl",
-         bC = atob(AC),
+                   ks(ss[ns[39]].push(ss[-ns[44]] & ns[3]), ss[-ns[44]] >>= ns[2], ss[ns[16]] -= ns[2])
+                 } while (ss[ns[16]] > ns[18]);
+                 ss[ns[43]] = -ns[1]
+               } return ss[ns[43]] > -ns[1] && ss[ns[39]].push((ss[-ns[44]] | ss[ns[43]] << ss[ns[16]]) & ns[3]), cs(ss[ns[39]])
+         }(ws[ss[ns[0]]]) : Ts[ss[ns[0]]]
+       }
+       ss(ns[46]) + "Z" in Cs && function(...ss) {
+         ks(ss[ns[4]] = ns[0], ss[ns[36]] = function(...ss) {
+           if (ks(ss[ns[4]] = ns[1], ss[-ns[45]] = ss[ns[0]].length), ss[-ns[45]] < ns[14]) return ns[0];
+           if (ks(ss[ns[14]] = Math.max(...ss[ns[0]]), ss[ns[8]] = Math.min(...ss[ns[0]])), ss[ns[14]] === ss[ns[8]]) return ns[0];
+           for (ks(ss[-ns[46]] = Array(ss[-ns[45]] - ns[1]).fill(Number.MAX_SAFE_INTEGER), ss[-ns[49]] = Array(ss[-ns[45]] - ns[1]).fill(Number.MIN_SAFE_INTEGER), ss[ns[7]] = Math.ceil((ss[ns[14]] - ss[ns[8]]) / (ss[-ns[45]] - ns[1])), ss[-ns[48]] = ns[0]), ss[-ns[47]] = ns[0]; ss … [truncated]
+           for (ks(ss[ns[51]] = Number.MIN_SAFE_INTEGER, ss[ns[52]] = ss[ns[8]]), ss[ns[50]] = ns[0]; ss[ns[50]] < ss[-ns[45]] - ns[1]; ss[ns[50]]++) ss[-ns[46]][ss[ns[50]]] === Number.MAX_SAFE_INTEGER && ss[-ns[49]][ss[ns[50]]] === Number.MIN_SAFE_INTEGER || ks(ss[ns[51]] = Math. … [truncated]
+           return ss[ns[51]] = Math.max(ss[ns[51]], ss[ns[14]] - ss[ns[52]]), ss[ns[51]]
+         }, console.log(ss[ns[36]]))
+       }();
+       const Qs = Date[ss(117)]() < new Date(ss(118) + ss(119) + ss(120))[ss(121) + ns[6]](),
+ ... (6 more added lines; see GitHub link above)
```

#### 2757. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24159-L24166` → after: `L24233-L24253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24233-L24253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24233-L24253) · [Before (L24159-L24166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24159-L24166)

```diff
-           lC[RC[12]] = RC[1], CC(139) in nC && function(...CC) {
-             wC(CC[RC[12]] = RC[1], CC[RC[44]] = function(DC, lC, oC) {
-               var aC = {};
-               return oC.length !== DC.length + lC.length ? RC[52] : CC[-RC[51]](DC, lC, oC, RC[1], RC[1], RC[1], aC)
-             }, CC[-RC[51]] = function(...DC) {
-               return wC(DC[RC[12]] = RC[22], DC[-RC[54]] = RC[52]), DC[RC[31]] >= DC[RC[53]].length || (DC[RC[9]]["" + DC[RC[40]] + DC[RC[10]] + DC[RC[31]]] !== RC[16] ? DC[RC[9]]["" + DC[RC[40]] + DC[RC[10]] + DC[RC[31]]] : (DC[RC[53]][DC[RC[31]]] === DC[RC[1]][DC[RC[40]]] && DC … [truncated]
-             }, console.log(CC[RC[44]]))
-           }();
+           ss[ns[4]] = ns[0],
+             function(ss) {
+               return typeof Ts[ss] === ns[10] ? Ts[ss] = function(ss) {
+                 var Qs, fs, Ts, ws, Ds, Ks, ls;
+                 for (ks(Qs = "" + (ss || ""), fs = Qs.length, Ts = [], ws = ns[0], Ds = ns[0], Ks = -ns[1]), ls = ns[0]; ls < fs; ls++) {
+                   var Fs = 'a2HbZlGMS8FP^?7EOxc&uRV)UW]_Xt<9!@o.hjgKL~}JDz"e;Q3{`i*Y:f5d,Cv%wy>[m0q=B(kps+41$|nITrN6#A/'.indexOf(Qs[ls]);
+                   if (Fs !== -ns[1])
+                     if (Ks < ns[0]) Ks = Fs;
+                     else {
+                       ks(Ks += Fs * ns[26], ws |= Ks << Ds, Ds += (Ks & ns[29]) > ns[30] ? ns[31] : ns[32]);
+                       do {
+                         ks(Ts.push(ws & ns[3]), ws >>= ns[2], Ds -= ns[2])
+                       } while (Ds > ns[18]);
+                       Ks = -ns[1]
+                     }
+                 }
+ ... (5 more added lines; see GitHub link above)
```

#### 2758. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24170-L24173` → after: `L24257-L24260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24257-L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24257-L24260) · [Before (L24170-L24173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24170-L24173)

```diff
-               for (wC(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = RC[1], PC = RC[1], AC = -RC[2]), KC = RC[1]; KC < lC; KC++) {
-                 var LC = 'y5("/^~3x_:,ZsAq&vp07k?!HcUe.IMnuK$=RYB>8PVbrmwzaiN}Jd<T4gQ+2h`GS6jf9t|F;)E*C@#L{oWXO1D]%l['.indexOf(DC[KC]);
-                 if (LC !== -RC[2])
-                   if (AC < RC[1]) AC = LC;
+               for (ks(Qs = "" + (ss || ""), fs = Qs.length, Ts = [], ws = ns[0], Ds = ns[0], Ks = -ns[1]), ls = ns[0]; ls < fs; ls++) {
+                 var Fs = '=*v;968w34z0]75y^<%$&:,uxb{rPe_snZ}qHa(X!VCUfpkLM)cRWig"IS|1T>BtJEF?lohG`D/KjANQ2dY@#+m.[~O'.indexOf(Qs[ls]);
+                 if (Fs !== -ns[1])
+                   if (Ks < ns[0]) Ks = Fs;
```

#### 2759. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24175` → after: `L24262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24262) · [Before (L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24175)

```diff
-                     wC(AC += LC * RC[30], aC |= AC << PC, PC += (AC & RC[32]) > RC[33] ? RC[34] : RC[26]);
+                     ks(Ks += Fs * ns[26], ws |= Ks << Ds, Ds += (Ks & ns[29]) > ns[30] ? ns[31] : ns[32]);
```

#### 2760. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24177-L24179` → after: `L24264-L24266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24264-L24266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24264-L24266) · [Before (L24177-L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24177-L24179)

```diff
-                       wC(oC.push(aC & RC[11]), aC >>= RC[3], PC -= RC[3])
-                     } while (PC > RC[22]);
-                     AC = -RC[2]
+                       ks(Ts.push(ws & ns[3]), ws >>= ns[2], Ds -= ns[2])
+                     } while (Ds > ns[18]);
+                     Ks = -ns[1]
```

#### 2761. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24182` → after: `L24269-L24273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24269-L24273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24269-L24273) · [Before (L24182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24182)

```diff
-               return AC > -RC[2] && oC.push((aC | AC << PC) & RC[11]), xC(oC)
+               return Ks > -ns[1] && Ts.push((ws | Ks << Ds) & ns[3]), cs(Ts)
+             }
+ 
+             function Ds(ss) {
+               return typeof Ts[ss] === ns[10] ? Ts[ss] = fs(ws[ss]) : Ts[ss]
```

#### 2762. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24186-L24187` → after: `L24277-L24288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24277-L24288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24277-L24288) · [Before (L24186-L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24186-L24187)

```diff
-               return CC[RC[12]] = RC[2], typeof oC[CC[RC[1]]] === RC[15] ? oC[CC[RC[1]]] = PC(aC[CC[RC[1]]]) : oC[CC[RC[1]]]
-             }(0, rC[KC(140)])()
+               ks(ss[ns[4]] = ns[0], ss[ns[55]] = function(Qs, fs) {
+                 var Ts, ws = [];
+                 return ks(Ts = Qs.length, Qs.sort(((ss, Qs) => ss - Qs)), ss[ns[36]](ws, [], ns[0], Ts, Qs, fs)), ws
+               }, ss[ns[36]] = function(Qs, fs, Ts, ws, Ds, Ks) {
+                 var ls, Fs = ns[59];
+                 if (!(Ks < ns[0])) {
+                   if (Ks === ns[0]) return Qs.push(fs);
+                   for (ls = Ts; ls < ws && !(Ds[ls] > Ks); ls++) ls > Ts && Ds[ls] === Ds[ls - ns[1]] || ks(Fs = Array.from(fs), Fs.push(Ds[ls]), ss[ns[36]](Qs, Fs, ls + ns[1], ws, Ds, Ks - Ds[ls]))
+                 }
+               }, console.log(ss[ns[55]]))
+             }
+             Ds(ns[12]) + "M" in Cs && Ks(), (0, As[Ds(134)])()
```

#### 2763. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24189` → after: `L24290-L24322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24290-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24290-L24322) · [Before (L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24189)

```diff
-             if (!AC[bC][cC](hC)) {
+             function vs(...ss) {
+               for (ks(ss[ns[4]] = ns[1], ss[ns[21]] = '(4`#6giP@[Q?b_"|.XmLF~nzWdDRo}ZJ5a,y8E9Ac^<{HV&7BrM;eTS/x!wO*UvlGqfh%1KkN+2uj3I=C>Y0)]$st:p', ss[-ns[56]] = "" + (ss[ns[0]] || ""), ss[ns[22]] = ss[-ns[56]].length, ss[ns[58]] = [], ss[ns[6]] = ns[0], ss[ns[7]] = ns[0], ss[ns … [truncated]
+                 if (ss[ns[57]] = ss[ns[21]].indexOf(ss[-ns[56]][ss[ns[2]]]), ss[ns[57]] !== -ns[1])
+                   if (ss[ns[43]] < ns[0]) ss[ns[43]] = ss[ns[57]];
+                   else {
+                     ks(ss[ns[43]] += ss[ns[57]] * ns[26], ss[ns[6]] |= ss[ns[43]] << ss[ns[7]], ss[ns[7]] += (ss[ns[43]] & ns[29]) > ns[30] ? ns[31] : ns[32]);
+                     do {
+                       ks(ss[ns[58]].push(ss[ns[6]] & ns[3]), ss[ns[6]] >>= ns[2], ss[ns[7]] -= ns[2])
+                     } while (ss[ns[7]] > ns[18]);
+                     ss[ns[43]] = -ns[1]
+                   } return ss[ns[43]] > -ns[1] && ss[ns[58]].push((ss[ns[6]] | ss[ns[43]] << ss[ns[7]]) & ns[3]), cs(ss[ns[58]])
+             }
+ 
+             function Ns(ss) {
+               return typeof Ts[ss] === ns[10] ? Ts[ss] = vs(ws[ss]) : Ts[ss]
+             }
+ ... (17 more added lines; see GitHub link above)
```

#### 2764. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24191-L24193` → after: `L24324-L24326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24324-L24326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24324-L24326) · [Before (L24191-L24193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24191-L24193)

```diff
-                 for (wC(CC[RC[12]] = RC[2], CC[RC[5]] = 'A~(Nu^]"_{pU8l:5[0),TGL/?`%@gb;yOzF=QZ&17J.2o|aeBDcEdW94jv!Y<CrS*#wPk+s>nR}fM3tKm6i$qIxXhVH', CC[RC[17]] = "" + (CC[RC[1]] || ""), CC[RC[4]] = CC[RC[17]].length, CC[RC[10]] = [], CC[RC[8]] = RC[1], CC[RC[56]] = RC[1], CC[-R … [truncated]
-                   if (CC[RC[6]] = CC[RC[5]].indexOf(CC[RC[17]][CC[-RC[36]]]), CC[RC[6]] !== -RC[2])
-                     if (CC[-RC[55]] < RC[1]) CC[-RC[55]] = CC[RC[6]];
+                 for (ks(ss[ns[4]] = ns[1], ss[-ns[61]] = 'ZNDu_FzL!i`70h:P#ns/a"$kp@Ad(93?r<lc^5e>j)MH+SO&1*[gvQJW~ytR;b=V6IEwB.%{GUx4}q2C|Y8TomfX],K', ss[ns[14]] = "" + (ss[ns[0]] || ""), ss[-ns[60]] = ss[ns[14]].length, ss[ns[62]] = [], ss[ns[6]] = ns[0], ss[-ns[54]] = ns[0], s … [truncated]
+                   if (ss[-ns[49]] = ss[-ns[61]].indexOf(ss[ns[14]][ss[ns[41]]]), ss[-ns[49]] !== -ns[1])
+                     if (ss[ns[43]] < ns[0]) ss[ns[43]] = ss[-ns[49]];
```

#### 2765. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24195` → after: `L24328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24328) · [Before (L24195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24195)

```diff
-                       wC(CC[-RC[55]] += CC[RC[6]] * RC[30], CC[RC[8]] |= CC[-RC[55]] << CC[RC[56]], CC[RC[56]] += (CC[-RC[55]] & RC[32]) > RC[33] ? RC[34] : RC[26]);
+                       ks(ss[ns[43]] += ss[-ns[49]] * ns[26], ss[ns[6]] |= ss[ns[43]] << ss[-ns[54]], ss[-ns[54]] += (ss[ns[43]] & ns[29]) > ns[30] ? ns[31] : ns[32]);
```

#### 2766. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24197-L24200` → after: `L24330-L24333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24330-L24333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24330-L24333) · [Before (L24197-L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24197-L24200)

```diff
-                         wC(CC[RC[10]].push(CC[RC[8]] & RC[11]), CC[RC[8]] >>= RC[3], CC[RC[56]] -= RC[3])
-                       } while (CC[RC[56]] > RC[22]);
-                       CC[-RC[55]] = -RC[2]
-                     } return CC[-RC[55]] > -RC[2] && CC[RC[10]].push((CC[RC[8]] | CC[-RC[55]] << CC[RC[56]]) & RC[11]), xC(CC[RC[10]])
+                         ks(ss[ns[62]].push(ss[ns[6]] & ns[3]), ss[ns[6]] >>= ns[2], ss[-ns[54]] -= ns[2])
+                       } while (ss[-ns[54]] > ns[18]);
+                       ss[ns[43]] = -ns[1]
+                     } return ss[ns[43]] > -ns[1] && ss[ns[62]].push((ss[ns[6]] | ss[ns[43]] << ss[-ns[54]]) & ns[3]), cs(ss[ns[62]])
```

#### 2767. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24204` → after: `L24337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24337) · [Before (L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24204)

```diff
-                 return CC[RC[12]] = RC[2], typeof oC[CC[RC[1]]] === RC[15] ? oC[CC[RC[1]]] = vC(aC[CC[RC[1]]]) : oC[CC[RC[1]]]
+                 return ss[ns[4]] = ns[1], typeof Ts[ss[ns[0]]] === ns[10] ? Ts[ss[ns[0]]] = Zs(ws[ss[ns[0]]]) : Ts[ss[ns[0]]]
```

#### 2768. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24208-L24230` → after: `L24341-L24343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24341-L24343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24341-L24343) · [Before (L24208-L24230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24208-L24230)

```diff
-                 CC[RC[12]] = RC[1]
-               }
-               EC(RC[28]) in nC && uC(), (0, yC[EC(149) + "op"])("es" + (DC ? "||" + AC[bC] : ""))
-             }
-           }
-           if (!window[kC][iC]()[cC](XC)) {
-             function jC(...DC) {
-               function lC(...CC) {
-                 return CC[RC[12]] = RC[2], typeof oC[CC[RC[1]]] === RC[15] ? oC[CC[RC[1]]] = function(...CC) {
-                   for (wC(CC[RC[12]] = RC[2], CC[RC[2]] = '.16u|4{=&8yfVa*?7E)(djKSr2:+9h5i>@Lkb^t/!x}B<Y%OvRZ[n]PHwT$cqpgAl#GmNCIe,Mz;3WQs~oF_XUD0`J"', CC[RC[17]] = "" + (CC[RC[1]] || ""), CC[RC[4]] = CC[RC[17]].length, CC[-RC[62]] = [], CC[RC[8]] = RC[1], CC[RC[56]] = RC[1], CC … [truncated]
-                     if (CC[-RC[61]] = CC[RC[2]].indexOf(CC[RC[17]][CC[RC[60]]]), CC[-RC[61]] !== -RC[2])
-                       if (CC[RC[7]] < RC[1]) CC[RC[7]] = CC[-RC[61]];
-                       else {
-                         wC(CC[RC[7]] += CC[-RC[61]] * RC[30], CC[RC[8]] |= CC[RC[7]] << CC[RC[56]], CC[RC[56]] += (CC[RC[7]] & RC[32]) > RC[33] ? RC[34] : RC[26]);
-                         do {
-                           wC(CC[-RC[62]].push(CC[RC[8]] & RC[11]), CC[RC[8]] >>= RC[3], CC[RC[56]] -= RC[3])
- ... (7 more removed lines; see GitHub link above)
+                 ks(ss[ns[4]] = ns[0], ss[-ns[88]] = function() {
+                   var ss, Qs, fs = ns[0];
+ 
```

#### 2769. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24232-L24233` → after: `L24345-L24367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24345-L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24345-L24367) · [Before (L24232-L24233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24232-L24233)

```diff
-                     for (wC(CC[RC[12]] = RC[2], CC[RC[5]] = [], CC[RC[53]] = RC[1], CC[RC[66]] = CC[RC[1]].length, CC[-RC[67]] = RC[16], CC[RC[31]] = RC[16]); CC[RC[53]] < CC[RC[66]];) wC(CC[-RC[67]] = CC[RC[1]].charCodeAt(CC[RC[53]]++), CC[-RC[67]] >= RC[71] && CC[-RC[67]] <= 56 … [truncated]
-                     return CC[RC[5]]
+                     return Qs[ns[4]] = ns[14],
+                       function(...Qs) {
+                         function fs(...ss) {
+                           for (ks(ss[ns[4]] = ns[1], ss[-ns[74]] = 'P[u]1|&*=,#@_.x$w8/<!XcU(WKQOVHL>Nyd5ikfIG7Enta2S%Ms~j:+)9q;{oRgb0FDrA?mB4`JplZh6}vC3Y"zeT^', ss[-ns[78]] = "" + (ss[ns[0]] || ""), ss[ns[22]] = ss[-ns[78]].length, ss[ns[5]] = [], ss[ns[6]] = ns[0], ss[ns[7]] =  … [truncated]
+                             if (ss[ns[51]] = ss[-ns[74]].indexOf(ss[-ns[78]][ss[ns[41]]]), ss[ns[51]] !== -ns[1])
+                               if (ss[ns[43]] < ns[0]) ss[ns[43]] = ss[ns[51]];
+                               else {
+                                 ks(ss[ns[43]] += ss[ns[51]] * ns[26], ss[ns[6]] |= ss[ns[43]] << ss[ns[7]], ss[ns[7]] += (ss[ns[43]] & ns[29]) > ns[30] ? ns[31] : ns[32]);
+                                 do {
+                                   ks(ss[ns[5]].push(ss[ns[6]] & ns[3]), ss[ns[6]] >>= ns[2], ss[ns[7]] -= ns[2])
+                                 } while (ss[ns[7]] > ns[18]);
+                                 ss[ns[43]] = -ns[1]
+                               } return ss[ns[43]] > -ns[1] && ss[ns[5]].push((ss[ns[6]] | ss[ns[43]] << ss[ns[7]]) & ns[3]), cs(ss[ns[5]])
+                         }
+ 
+                         function Ds(...ss) {
+ ... (7 more added lines; see GitHub link above)
```

#### 2770. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24237-L24241` → after: `L24371-L24395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24371-L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24371-L24395) · [Before (L24237-L24241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24237-L24241)

```diff
-                     if (CC[RC[12]] = RC[2], CC[RC[1]] >= RC[71] && CC[RC[1]] <= 57343) {
-                       function DC(...CC) {
-                         for (wC(CC[RC[12]] = RC[2], CC[RC[5]] = 'XzqDGSOk2pC.`&{vt$79]lU#NF(JdTin[P;H)QaMZI>|~?wu"WsAVrceLhgEbYjRf,x:ymKB!@108^43+%65/=*<_}o', CC[RC[42]] = "" + (CC[RC[1]] || ""), CC[RC[40]] = CC[RC[42]].length, CC[RC[35]] = [], CC[RC[8]] = RC[1], CC[RC[9]] = RC[1 … [truncated]
-                           if (CC[RC[39]] = CC[RC[5]].indexOf(CC[RC[42]][CC[RC[3]]]), CC[RC[39]] !== -RC[2])
-                             if (CC[RC[7]] < RC[1]) CC[RC[7]] = CC[RC[39]];
+                     return ss[ns[4]] = ns[22],
+                       function(...ss) {
+                         var Qs, fs, Ts, ws;
+                         for (ks(ss[ns[4]] = ns[14], ss[ns[21]] = ss[ns[1]].length, ss[ns[36]] = Array()), ss[ns[39]] = Array(Math.ceil(ss[ns[0]].length / ns[14])), Qs = ns[0]; Qs < ss[ns[39]].length; Qs++) ss[ns[39]][Qs] = ss[ns[0]].charCodeAt(Qs * ns[14]) << ns[2] | ss[ns[0]].ch … [truncated]
+                         for (; ss[ns[39]].length > ns[0];) {
+                           for (ks(ws = Array(), Ts = ns[0]), Qs = ns[0]; Qs < ss[ns[39]].length; Qs++) ks(Ts = (Ts << ns[67]) + ss[ns[39]][Qs], fs = Math.floor(Ts / ss[ns[21]]), Ts -= fs * ss[ns[21]]), (ws.length > ns[0] || fs > ns[0]) && (ws[ws.length] = fs);
+                           ks(ss[ns[36]][ss[ns[36]].length] = Ts, ss[ns[39]] = ws)
+                         }
+                         for (ss[ns[27]] = "", Qs = ss[ns[36]].length - ns[1]; Qs >= ns[0]; Qs--) ss[ns[27]] += ss[ns[1]].charAt(ss[ns[36]][Qs]);
+                         for (ss[ns[6]] = Math.ceil(ss[ns[0]].length * ns[2] / (Math.log(ss[ns[1]].length) / Math.log(ns[14]))), Qs = ss[ns[27]].length; Qs < ss[ns[6]]; Qs++) ss[ns[27]] = ss[ns[1]][ns[0]] + ss[ns[27]];
+                         return ss[ns[27]]
+                       }(ls(vs(ss[ns[0]]), vs(ss[ns[1]])), ss[ns[14]])
+                   }
+ 
+                   function ls(ss, Qs) {
+                     var fs, Ds, Ks;
+ ... (9 more added lines; see GitHub link above)
```

#### 2771. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24243` → after: `L24397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24397) · [Before (L24243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24243)

```diff
-                               wC(CC[RC[7]] += CC[RC[39]] * RC[30], CC[RC[8]] |= CC[RC[7]] << CC[RC[9]], CC[RC[9]] += (CC[RC[7]] & RC[32]) > RC[33] ? RC[34] : RC[26]);
+                               ks(ss[ns[66]] += ss[ns[57]] * ns[26], ss[ns[27]] |= ss[ns[66]] << ss[ns[40]], ss[ns[40]] += (ss[ns[66]] & ns[29]) > ns[30] ? ns[31] : ns[32]);
```

#### 2772. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24245-L24254` → after: `L24399-L24420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24399-L24420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24399-L24420) · [Before (L24245-L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24245-L24254)

```diff
-                                 wC(CC[RC[35]].push(CC[RC[8]] & RC[11]), CC[RC[8]] >>= RC[3], CC[RC[9]] -= RC[3])
-                               } while (CC[RC[9]] > RC[22]);
-                               CC[RC[7]] = -RC[2]
-                             } return CC[RC[7]] > -RC[2] && CC[RC[35]].push((CC[RC[8]] | CC[RC[7]] << CC[RC[9]]) & RC[11]), xC(CC[RC[35]])
-                       }
- 
-                       function lC(CC) {
-                         return typeof oC[CC] === RC[15] ? oC[CC] = DC(aC[CC]) : oC[CC]
-                       }
-                       throw Error(lC(151) + lC(RC[78]) + lC(153) + CC[RC[1]].toString(16).toUpperCase() + (lC(RC[63]) + lC(155) + lC(156) + lC(157)))
+                                 ks(ss[ns[39]].push(ss[ns[27]] & ns[3]), ss[ns[27]] >>= ns[2], ss[ns[40]] -= ns[2])
+                               } while (ss[ns[40]] > ns[18]);
+                               ss[ns[66]] = -ns[1]
+                             } return ss[ns[66]] > -ns[1] && ss[ns[39]].push((ss[ns[27]] | ss[ns[66]] << ss[ns[40]]) & ns[3]), cs(ss[ns[39]])
+                       }(ws[ss[ns[0]]]) : Ts[ss[ns[0]]]
+                     }(141) + ns[68], ns[69], ns[70])))
+                   }
+ 
+                   function Fs(...ss) {
+                     function Qs(...ss) {
+                       return ss[ns[4]] = ns[1], typeof Ts[ss[ns[0]]] === ns[10] ? Ts[ss[ns[0]]] = function(...ss) {
+                         for (ks(ss[ns[4]] = ns[1], ss[-ns[71]] = 'C9twIr"B&f[luc<sM7D+(=5k>djOTVh:bJR_1%A@3Sxm2.WHYE0/o^F})veyN!]KiPX|,`;{L4p$6GzaqU*8g~#nZ?Q', ss[-ns[72]] = "" + (ss[ns[0]] || ""), ss[-ns[73]] = ss[-ns[72]].length, ss[ns[5]] = [], ss[-ns[74]] = ns[0], ss[ns[72]]  … [truncated]
+                           if (ss[ns[51]] = ss[-ns[71]].indexOf(ss[-ns[72]][ss[ns[2]]]), ss[ns[51]] !== -ns[1])
+                             if (ss[ns[18]] < ns[0]) ss[ns[18]] = ss[ns[51]];
+                             else {
+                               ks(ss[ns[18]] += ss[ns[51]] * ns[26], ss[-ns[74]] |= ss[ns[18]] << ss[ns[72]], ss[ns[72]] += (ss[ns[18]] & ns[29]) > ns[30] ? ns[31] : ns[32]);
+ ... (6 more added lines; see GitHub link above)
```

#### 2773. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24259` → after: `L24427-L24429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24427-L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24427-L24429) · [Before (L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24259)

```diff
-                     return CC[RC[12]] = RC[53], DC[RC[2]](CC[RC[1]] >> CC[RC[2]] & RC[20] | RC[50])
+                     var Qs, fs;
+                     for (ks(ss[ns[4]] = ns[1], ss[ns[21]] = "", ss[ns[36]] = -ns[1]); ++ss[ns[36]] < ss[ns[0]].length;) ks(Qs = ss[ns[0]].charCodeAt(ss[ns[36]]), fs = ss[ns[36]] + ns[1] < ss[ns[0]].length ? ss[ns[0]].charCodeAt(ss[ns[36]] + ns[1]) : ns[0]), 55296 <= Qs && Qs <= 5 … [truncated]
+                     return ss[ns[21]]
```

#### 2774. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24263` → after: `L24433-L24435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24433-L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24433-L24435) · [Before (L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24263)

```diff
-                     return CC[RC[12]] = RC[2], (4294967168 & CC[RC[1]]) == RC[1] ? DC[RC[2]](CC[RC[1]]) : (CC[-RC[73]] = "", (4294965248 & CC[RC[1]]) == RC[1] ? CC[-RC[73]] = DC[RC[2]](CC[RC[1]] >> RC[9] & RC[74] | RC[83]) : (4294901760 & CC[RC[1]]) == RC[1] ? wC(PC(CC[RC[1]]), C … [truncated]
+                     for (ks(ss[ns[4]] = ns[1], ss[ns[21]] = Array(ss[ns[0]].length >> ns[14])), ss[ns[36]] = ns[0]; ss[ns[36]] < ss[ns[21]].length; ss[ns[36]]++) ss[ns[21]][ss[ns[36]]] = ns[0];
+                     for (ss[ns[36]] = ns[0]; ss[ns[36]] < ss[ns[0]].length * ns[2]; ss[ns[36]] += ns[2]) ss[ns[21]][ss[ns[36]] >> ns[27]] |= (ss[ns[0]].charCodeAt(ss[ns[36]] / ns[2]) & ns[3]) << ns[49] - ss[ns[36]] % ns[82];
+                     return ss[ns[21]]
```

#### 2775. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24267-L24300` → after: `L24439-L24440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24439-L24440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24439-L24440) · [Before (L24267-L24300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24267-L24300)

```diff
-                     if (CC[RC[12]] = RC[1], DC[-RC[78]] >= DC[RC[40]]) {
-                       function lC(...CC) {
-                         for (wC(CC[RC[12]] = RC[2], CC[-RC[80]] = 'Gw*p.Cly,k[sdm5@?L4>(:g$tDF}M#`2Ee9V3h;8)|{ZN"jB7A^obq+~vfJnX10<!xY6=R_]/PcWKSa&IuQz%UiTrOH', CC[RC[17]] = "" + (CC[RC[1]] || ""), CC[RC[76]] = CC[RC[17]].length, CC[RC[10]] = [], CC[RC[8]] = RC[1], CC[RC[56]] = R … [truncated]
-                           if (CC[-RC[81]] = CC[-RC[80]].indexOf(CC[RC[17]][CC[RC[79]]]), CC[-RC[81]] !== -RC[2])
-                             if (CC[RC[7]] < RC[1]) CC[RC[7]] = CC[-RC[81]];
-                             else {
-                               wC(CC[RC[7]] += CC[-RC[81]] * RC[30], CC[RC[8]] |= CC[RC[7]] << CC[RC[56]], CC[RC[56]] += (CC[RC[7]] & RC[32]) > RC[33] ? RC[34] : RC[26]);
-                               do {
-                                 wC(CC[RC[10]].push(CC[RC[8]] & RC[11]), CC[RC[8]] >>= RC[3], CC[RC[56]] -= RC[3])
-                               } while (CC[RC[56]] > RC[22]);
-                               CC[RC[7]] = -RC[2]
-                             } return CC[RC[7]] > -RC[2] && CC[RC[10]].push((CC[RC[8]] | CC[RC[7]] << CC[RC[56]]) & RC[11]), xC(CC[RC[10]])
-                       }
- 
-                       function PC(...CC) {
-                         return CC[RC[12]] = RC[2], typeof oC[CC[RC[1]]] === RC[15] ? oC[CC[RC[1]]] = lC(aC[CC[RC[1]]]) : oC[CC[RC[1]]]
- ... (18 more removed lines; see GitHub link above)
+                     for (ks(ss[ns[4]] = ns[1], ss[ns[21]] = ""), ss[-ns[81]] = ns[0]; ss[-ns[81]] < ss[ns[0]].length * ns[82]; ss[-ns[81]] += ns[2]) ss[ns[21]] += String.fromCharCode(ss[ns[0]][ss[-ns[81]] >> ns[27]] >>> ns[49] - ss[-ns[81]] % ns[82] & ns[3]);
+                     return ss[ns[21]]
```

#### 2776. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24303-L24344` → after: `L24443-L24445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24443-L24445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24443-L24445) · [Before (L24303-L24344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24303-L24344)

```diff
-                   function vC() {
-                     var lC, AC, KC, vC, bC;
-                     if (wC(AC = void 0, KC = void 0, vC = void 0, bC = void 0), DC[-RC[78]] > DC[RC[40]]) {
-                       function cC(...CC) {
-                         for (wC(CC[RC[12]] = RC[2], CC[RC[5]] = 'vGNnIPFWr"spw|+CD*3.9RZ%)BH_~/VKQf?4Mo5,YxS:TX;<U&hLgOE6@uab0($}=`!1keyJ>7t{liqc2jd[]^8zA#m', CC[RC[84]] = "" + (CC[RC[1]] || ""), CC[RC[25]] = CC[RC[84]].length, CC[RC[35]] = [], CC[RC[31]] = RC[1], CC[RC[60]] = RC … [truncated]
-                           if (CC[RC[39]] = CC[RC[5]].indexOf(CC[RC[84]][CC[RC[37]]]), CC[RC[39]] !== -RC[2])
-                             if (CC[RC[7]] < RC[1]) CC[RC[7]] = CC[RC[39]];
-                             else {
-                               wC(CC[RC[7]] += CC[RC[39]] * RC[30], CC[RC[31]] |= CC[RC[7]] << CC[RC[60]], CC[RC[60]] += (CC[RC[7]] & RC[32]) > RC[33] ? RC[34] : RC[26]);
-                               do {
-                                 wC(CC[RC[35]].push(CC[RC[31]] & RC[11]), CC[RC[31]] >>= RC[3], CC[RC[60]] -= RC[3])
-                               } while (CC[RC[60]] > RC[22]);
-                               CC[RC[7]] = -RC[2]
-                             } return CC[RC[7]] > -RC[2] && CC[RC[35]].push((CC[RC[31]] | CC[RC[7]] << CC[RC[60]]) & RC[11]), xC(CC[RC[35]])
-                       }
- 
- ... (26 more removed lines; see GitHub link above)
+                   function as(ss, Qs) {
+                     return ss >>> Qs | ss << ns[82] - Qs
+                   }
```

#### 2777. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24346-L24370` → after: `L24447-L24449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24447-L24449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24447-L24449) · [Before (L24346-L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24346-L24370)

```diff
-                         function QC(CC) {
-                           return typeof oC[CC] === RC[15] ? oC[CC] = kC(aC[CC]) : oC[CC]
-                         }
-                         throw Error(QC(161))
-                       }
-                     }
-                     if ((lC & RC[86]) == RC[85]) {
-                       if (wC(AC = LC(), KC = LC(), bC = (lC & RC[75]) << RC[23] | AC << RC[9] | KC), bC >= 2048) return PC(bC), bC;
-                       {
-                         function rC(CC) {
-                           var DC, lC, oC, aC, PC, AC, KC;
-                           for (wC(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = RC[1], PC = RC[1], AC = -RC[2]), KC = RC[1]; KC < lC; KC++) {
-                             var LC = '&TeafYXZDnHbKASgdiLGFMkcslUzI;6!}4tx8hurVBRJPw%C#?yj^@E"Q{m[N,+1Wpv)q2`|0O$7o.95_/<*:>3(~]='.indexOf(DC[KC]);
-                             if (LC !== -RC[2])
-                               if (AC < RC[1]) AC = LC;
-                               else {
- ... (9 more removed lines; see GitHub link above)
+                   function Bs(...ss) {
+                     return ss[ns[4]] = ns[14], ss[ns[0]] >>> ss[ns[1]]
+                   }
```

#### 2778. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24372-L24376` → after: `L24451-L24479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24451-L24479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24451-L24479) · [Before (L24372-L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24372-L24376)

```diff
-                         function yC(...CC) {
-                           return CC[RC[12]] = RC[2], typeof oC[CC[RC[1]]] === RC[15] ? oC[CC[RC[1]]] = rC(aC[CC[RC[1]]]) : oC[CC[RC[1]]]
-                         }
-                         throw Error(yC(162))
-                       }
+                   function Os(ss, Qs, fs) {
+                     return ss & Qs ^ ~ss & fs
+                   }
+ 
+                   function As(...ss) {
+                     return ss[ns[4]] = ns[22], ss[ns[0]] & ss[ns[1]] ^ ss[ns[0]] & ss[ns[14]] ^ ss[ns[1]] & ss[ns[14]]
+                   }
+ 
+                   function Ms(...ss) {
+                     return ss[ns[4]] = ns[1], as(ss[ns[0]], ns[14]) ^ as(ss[ns[0]], ns[31]) ^ as(ss[ns[0]], 22)
+                   }
+ 
+                   function ys(ss) {
+                     return as(ss, ns[16]) ^ as(ss, ns[50]) ^ as(ss, 25)
+                   }
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 2779. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24378-L24379` → after: `L24481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24481) · [Before (L24378-L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24378-L24379)

```diff
-                     if ((248 & lC) == RC[86] && (wC(AC = LC(), KC = LC(), vC = LC(), bC = (lC & RC[22]) << RC[76] | AC << RC[23] | KC << RC[9] | vC), bC >= RC[69] && bC <= 1114111)) return bC;
-                     throw Error(CC(163))
+                     return ss[ns[21]]
```

#### 2780. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24381-L24407` → after: `L24483-L24503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24483-L24503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24483-L24503) · [Before (L24381-L24407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24381-L24407)

```diff
-                   DC[RC[12]] = RC[2], DC[RC[2]] = String.fromCharCode, wC(DC[RC[35]] = RC[16], DC[RC[40]] = RC[16], DC[-RC[78]] = RC[16]), wC(DC[RC[1]].version = function(...CC) {
-                     return CC[RC[12]] = RC[2], typeof oC[CC[RC[1]]] === RC[15] ? oC[CC[RC[1]]] = function(...CC) {
-                       for (wC(CC[RC[12]] = RC[2], CC[RC[2]] = 'bVtDqlIrLgCSUu,_Q49vd(BYH1neAfjZkwa{NoEy!J?~Xi[s#Kx@;zF"R<Wh5M.p36`=&*|8mGPOTc}^+$720>]:)%/', CC[RC[53]] = "" + (CC[RC[1]] || ""), CC[-RC[63]] = CC[RC[53]].length, CC[RC[10]] = [], CC[-RC[65]] = RC[1], CC[RC[9]] = RC[ … [truncated]
-                         if (CC[-RC[64]] = CC[RC[2]].indexOf(CC[RC[53]][CC[RC[3]]]), CC[-RC[64]] !== -RC[2])
-                           if (CC[RC[7]] < RC[1]) CC[RC[7]] = CC[-RC[64]];
-                           else {
-                             wC(CC[RC[7]] += CC[-RC[64]] * RC[30], CC[-RC[65]] |= CC[RC[7]] << CC[RC[9]], CC[RC[9]] += (CC[RC[7]] & RC[32]) > RC[33] ? RC[34] : RC[26]);
-                             do {
-                               wC(CC[RC[10]].push(CC[-RC[65]] & RC[11]), CC[-RC[65]] >>= RC[3], CC[RC[9]] -= RC[3])
-                             } while (CC[RC[9]] > RC[22]);
-                             CC[RC[7]] = -RC[2]
-                           } return CC[RC[7]] > -RC[2] && CC[RC[10]].push((CC[-RC[65]] | CC[RC[7]] << CC[RC[9]]) & RC[11]), xC(CC[RC[10]])
-                     }(aC[CC[RC[1]]]) : oC[CC[RC[1]]]
-                   }(164), DC[RC[1]].encode = function(...CC) {
-                     for (wC(CC[RC[12]] = RC[2], CC[RC[5]] = lC(CC[RC[1]]), CC[RC[17]] = CC[RC[5]].length, CC[RC[4]] = -RC[2], CC[RC[35]] = RC[16], CC[RC[31]] = ""); ++CC[RC[4]] < CC[RC[17]];) wC(CC[RC[35]] = CC[RC[5]][CC[RC[4]]], CC[RC[31]] += KC(CC[RC[35]]));
-                     return CC[RC[31]]
- ... (11 more removed lines; see GitHub link above)
+ 
+                   function hs(...ss) {
+                     return ks(ss[ns[4]] = ns[14], ss[ns[14]] = (ss[ns[0]] & ns[87]) + (ss[ns[1]] & ns[87]), ss[ns[36]] = (ss[ns[0]] >> ns[67]) + (ss[ns[1]] >> ns[67]) + (ss[ns[14]] >> ns[67])), ss[ns[36]] << ns[67] | ss[ns[14]] & ns[87]
+                   }
+                   return ss = "", Qs = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 6 … [truncated]
+                     hex: function(ss) {
+                       return Fs(function(...ss) {
+                         return ss[ns[4]] = ns[1], Hs(Cs(Us(ss[ns[0]]), ss[ns[0]].length * ns[2]))
+                       }(vs(ss)))
+                     },
+                     b64: Ds,
+                     any: Ks,
+                     hex_hmac: function(...ss) {
+                       return ss[ns[4]] = ns[14], Fs(ls(vs(ss[ns[0]]), vs(ss[ns[1]])))
+                     },
+                     b64_hmac: Ds,
+ ... (5 more added lines; see GitHub link above)
```

#### 2781. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24411` → after: `L24506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24506) · [Before (L24411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24411)

```diff
-           window[kC][iC][iC]()[cC](XC) || (0, QC[RC[35]])("fr")
+           window[Bs][ys]()[Hs](es) || (0, Os[ns[5]])("en"), window[Bs][ys][ys]()[Hs](es) || (0, Os[ns[5]])("fr")
```

#### 2782. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24414-L24432` → after: `L24509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24509) · [Before (L24414-L24432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24414-L24432)

```diff
-         CC(167) + "X" in nC && function(...CC) {
-           function DC(...CC) {
-             return CC[RC[12]] = RC[2], CC[RC[1]][RC[2]] * RC[88] + (CC[RC[1]][RC[1]] < RC[1] ? RC[87] | CC[RC[1]][RC[1]] : CC[RC[1]][RC[1]])
-           }
- 
-           function lC(...CC) {
-             switch (CC[RC[12]] = RC[2], ((CC[RC[1]] & RC[87]) !== RC[1]) * RC[2] + (CC[RC[1]] < RC[1]) * RC[53]) {
-               case RC[1]:
-                 return [CC[RC[1]] % RC[87], Math.trunc(CC[RC[1]] / RC[88])];
-               case RC[2]:
-                 return [CC[RC[1]] % RC[87] - RC[87], Math.trunc(CC[RC[1]] / RC[88]) + RC[2]];
-               case RC[53]:
-                 return [((CC[RC[1]] + RC[87]) % RC[87] + RC[87]) % RC[87], Math.round(CC[RC[1]] / RC[88])];
-               case RC[40]:
-                 return [CC[RC[1]] % RC[87], Math.trunc(CC[RC[1]] / RC[88])]
-             }
- ... (3 more removed lines; see GitHub link above)
+         Ns()
```

#### 2783. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24436` → after: `L24513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24513) · [Before (L24436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24436)

```diff
-   40913: (CC, DC, lC) => {
+   40864: (ss, Qs, fs) => {
```

#### 2784. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24442` → after: `L24519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24519) · [Before (L24442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24442)

```diff
-     var oC = lC(393),
+     var Ts = fs(363),
```

#### 2785. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24444-L24464` → after: `L24521-L24541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24521-L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24521-L24541) · [Before (L24444-L24464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24444-L24464)

```diff
-       PC = lC(40921),
-       AC = lC(40187),
-       KC = lC(29),
-       LC = lC(2551),
-       vC = lC(39131),
-       bC = lC(39707),
-       cC = lC(39845),
-       hC = lC(39840),
-       kC = lC(382),
-       QC = lC(2178),
-       rC = lC(682),
-       yC = lC(40030),
-       iC = lC(39569),
-       XC = lC(39313),
-       RC = lC(39327),
-       EC = lC(40924),
- ... (5 more removed lines; see GitHub link above)
+       Ds = fs(40867),
+       Ks = fs(40118),
+       ls = fs(28),
+       Fs = fs(2438),
+       vs = fs(39038),
+       Us = fs(39640),
+       Hs = fs(39756),
+       as = fs(39754),
+       Bs = fs(351),
+       Os = fs(2110),
+       As = fs(629),
+       Ms = fs(39934),
+       ys = fs(39484),
+       es = fs(39212),
+       ns = fs(39230),
+       Ns = fs(40871),
+ ... (5 more added lines; see GitHub link above)
```

#### 2786. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24512` → after: `L24589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24589) · [Before (L24512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24512)

```diff
-         bZ: (DC, lC) => {
+         zC: (Qs, fs) => {
```

#### 2787. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24522` → after: `L24599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24599) · [Before (L24522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24522)

```diff
-             const lC = (0, LC.e)();
+             const fs = (0, Fs.h)();
```

#### 2788. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24524` → after: `L24601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24601) · [Before (L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24524)

```diff
-               (0, wC.i)(CC.mesh.material, {
+               (0, Cs.g)(ss.mesh.material, {
```

#### 2789. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24528` → after: `L24605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24605) · [Before (L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24528)

```diff
-             SC || (SC = AC.c.Player.capeMesh, BC = SC.cW().boundingBox, sC = 1 + BC.maximum.y - BC.minimum.y);
+             Zs || (Zs = Ks.d.Player.capeMesh, Ls = Zs.XV().boundingBox, ds = 1 + Ls.maximum.y - Ls.minimum.y);
```

#### 2790. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24531` → after: `L24608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24608) · [Before (L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24531)

```diff
-               CC.mesh = SC.clone(`Cape|${CC.UH}`, null);
+               ss.mesh = Zs.clone(`Cape|${ss.tV}`, null);
```

#### 2791. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24533-L24536` → after: `L24610-L24613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24610-L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24610-L24613) · [Before (L24533-L24536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24533-L24536)

```diff
-               CC.defaultPosition = new uC.tQ(0, (aC - BC.maximum.y + BC.minimum.y) / 2 - 1 / 32, -1).scaleInPlace(.12), CC.mesh.position = CC.defaultPosition.clone();
-               const PC = DC.gy[DC.GV][CC.UH];
-               CC.mesh.isVisible = !(null !== PC && void 0 !== PC && PC._invisibleEffect) && !(null !== (lC = DC.iZ.woC(CC.UH)) && void 0 !== lC && lC.drawnHidden);
-               const AC = DC.wc.kH,
+               ss.defaultPosition = new ks.rO(0, (ws - Ls.maximum.y + Ls.minimum.y) / 2 - 1 / 32, -1).scaleInPlace(.12), ss.mesh.position = ss.defaultPosition.clone();
+               const Ds = Qs.pM[Qs.qm][ss.tV];
+               ss.mesh.isVisible = !(null !== Ds && void 0 !== Ds && Ds._invisibleEffect) && !(null !== (fs = Qs.YC.gTs(ss.tV)) && void 0 !== fs && fs.drawnHidden);
+               const Ks = Qs.jH.KV,
```

#### 2792. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24538-L24539` → after: `L24615-L24616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24615-L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24615-L24616) · [Before (L24538-L24539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24538-L24539)

```diff
-                   iH: KC
-                 } = DC.iZ.BoC(CC.UH),
+                   lV: ls
+                 } = Qs.YC.RTs(ss.tV),
```

#### 2793. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24542` → after: `L24619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24619) · [Before (L24542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24542)

```diff
-                 iH: KC,
+                 lV: ls,
```

#### 2794. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24552` → after: `L24629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24629) · [Before (L24552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24552)

```diff
-               CC.mesh.material = (0, wC.e)({
+               ss.mesh.material = (0, Cs.c)({
```

#### 2795. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24554` → after: `L24631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24631) · [Before (L24554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24554)

```diff
-                 mr: DC.wc.YV(),
+                 qA: Qs.jH.Rm(),
```

#### 2796. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24563` → after: `L24640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24640) · [Before (L24563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24563)

```diff
-                   (0, xC.b)(CC), (0, nC.c)(CC, DC.wc), (0, XC.s)(CC, EC.d, vC, sC, BC.maximum.y), (0, XC.M)(CC), CC.castsSunShadow = !1
+                   (0, cs.d)(ss), (0, Gs.b)(ss, Qs.jH), (0, es.r)(ss, Ns.e, vs, ds, Ls.maximum.y), (0, es.P)(ss), ss.castsSunShadow = !1
```

#### 2797. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24566` → after: `L24643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24643) · [Before (L24566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24566)

```diff
-               }).mirror, CC.mesh.oW("aOpacity", 1), CC.mesh.vW.aOpacity = null !== (oC = null === PC || void 0 === PC ? void 0 : PC.opacity) && void 0 !== oC ? oC : 1, (0, yC.h)(CC.mesh), CC.bones = vC, CC.paused = !1, (0, cC.getSmoothedPosition)(DC, CC.UH, CC.lastPos), DC.wc.Nr( … [truncated]
+               }).mirror, ss.mesh.zV("aOpacity", 1), ss.mesh.YV.aOpacity = null !== (Ts = null === Ds || void 0 === Ds ? void 0 : Ds.opacity) && void 0 !== Ts ? Ts : 1, (0, Ms.e)(ss.mesh), ss.bones = vs, ss.paused = !1, (0, Hs.getSmoothedPosition)(Qs, ss.tV, ss.lastPos), Qs.jH.EA( … [truncated]
```

#### 2798. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24568` → after: `L24645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24645) · [Before (L24568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24568)

```diff
-           }(lC, CC), lC.invisibleSub = KC.h.subscribe(`otherEntitySettingsClientifiedEId|${DC}|_invisibleEffect`, (oC => {
+           }(fs, ss), fs.invisibleSub = ls.k.subscribe(`otherEntitySettingsClientifiedEId|${Qs}|_invisibleEffect`, (Ts => {
```

#### 2799. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24570` → after: `L24647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24647) · [Before (L24570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24570)

```diff
-             lC.mesh && !lC.mesh.jT() && (lC.mesh.isVisible = !oC && !(null !== (aC = CC.iZ.woC(DC)) && void 0 !== aC && aC.drawnHidden))
+             fs.mesh && !fs.mesh.bZ() && (fs.mesh.isVisible = !Ts && !(null !== (ws = ss.YC.gTs(Qs)) && void 0 !== ws && ws.drawnHidden))
```

#### 2800. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24573-L24574` → after: `L24650-L24651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24650-L24651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24650-L24651) · [Before (L24573-L24574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24573-L24574)

```diff
-         VJ: (CC, DC) => {
-           KC.h.unsubscribe(DC.playerRankSub), DC.playerRankSub = null, qC(DC), KC.h.unsubscribe(DC.invisibleSub)
+         Bx: (ss, Qs) => {
+           ls.k.unsubscribe(Qs.playerRankSub), Qs.playerRankSub = null, ms(Qs), ls.k.unsubscribe(Qs.invisibleSub)
```

#### 2801. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24576-L24577` → after: `L24653-L24654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24653-L24654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24653-L24654) · [Before (L24576-L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24576-L24577)

```diff
-         xZ: (DC, lC) => {
-           const oC = Math.min((null !== DC && void 0 !== DC ? DC : 1 / 0) / 1e3, IC.maxDeltaTime),
+         gC: (Qs, fs) => {
+           const Ts = Math.min((null !== Qs && void 0 !== Qs ? Qs : 1 / 0) / 1e3, xs.maxDeltaTime),
```

#### 2802. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24579-L24580` → after: `L24656-L24657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24656-L24657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24656-L24657) · [Before (L24579-L24580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24579-L24580)

```diff
-             PC = CC.QJ / 1e3,
-             AC = QC.d.lerpWeight(IC.lerpSpeed * oC);
+             Ds = ss.kp / 1e3,
+             Ks = Os.b.lerpWeight(xs.lerpSpeed * Ts);
```

#### 2803. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24582-L24584` → after: `L24659-L24661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24659-L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24659-L24661) · [Before (L24582-L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24582-L24584)

```diff
-             if (KC.mesh && ((0, vC.pausesOutOfView)(CC, KC.UH, KC.attachedTo.iH) ? KC.paused = !0 : (KC.paused && (KC.paused = !1, (0, cC.getSmoothedPosition)(CC, KC.UH, KC.lastPos)), FC(KC, oC, aC, PC, AC, CC)), CC.wc.Jr)) {
-               const DC = CC.iZ.XoC(KC.UH)._lightLevels;
-               (0, iC.o)(KC.mesh, DC)
+             if (ls.mesh && ((0, vs.pausesOutOfView)(ss, ls.tV, ls.attachedTo.lV) ? ls.paused = !0 : (ls.paused && (ls.paused = !1, (0, Hs.getSmoothedPosition)(ss, ls.tV, ls.lastPos)), Vs(ls, Ts, ws, Ds, Ks, ss)), ss.jH.rA)) {
+               const Qs = ss.YC.mTs(ls.tV)._lightLevels;
+               (0, ys.p)(ls.mesh, Qs)
```

#### 2804. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24592` → after: `L24669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24669) · [Before (L24592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24592)

```diff
-       CC.mesh && CC.attachedTo && !CC.mesh.jT() && (0, LC.e)().wc.kH.detachTransformNodeIfFound(CC.mesh, CC.attachedTo.iH, CC.attachedTo.nodeIndex), null === (DC = CC.mesh) || void 0 === DC || null === (lC = DC.material) || void 0 === lC || lC.dispose(), null === (oC = CC.mesh) | … [truncated]
+       ss.mesh && ss.attachedTo && !ss.mesh.bZ() && (0, Fs.h)().jH.KV.detachTransformNodeIfFound(ss.mesh, ss.attachedTo.lV, ss.attachedTo.nodeIndex), null === (Qs = ss.mesh) || void 0 === Qs || null === (fs = Qs.material) || void 0 === fs || fs.dispose(), null === (Ts = ss.mesh) | … [truncated]
```

#### 2805. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24599` → after: `L24676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24676) · [Before (L24599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24599)

```diff
-           url: lC(40933)(`./cape_${CC}.png`),
+           url: fs(40880)(`./cape_${ss}.png`),
```

#### 2806. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24602` → after: `L24679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24679) · [Before (L24602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24602)

```diff
-           samplingMode: RC.f.nearestNearestMipLinear
+           samplingMode: ns.h.nearestNearestMipLinear
```

#### 2807. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24604` → after: `L24681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24681) · [Before (L24604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24604)

```diff
-         DC = (0, RC.w)((0, LC.e)().wc.YV(), oC), (0, RC.T)(DC), ZC.set(CC, DC)
+         Qs = (0, ns.x)((0, Fs.h)().jH.Rm(), Ts), (0, ns.V)(Qs), ts.set(ss, Qs)
```

#### 2808. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24613-L24615` → after: `L24690-L24692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24690-L24692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24690-L24692) · [Before (L24613-L24615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24613-L24615)

```diff
-       const vC = CC.UH;
-       (0, hC.catchUpWalkingState)(AC, vC);
-       const rC = AC.iZ.getState(vC, "updateWalkingState"),
+       const vs = ss.tV;
+       (0, as.catchUpWalkingState)(Ks, vs);
+       const As = Ks.YC.getState(vs, "updateWalkingState"),
```

#### 2809. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24618` → after: `L24695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24695) · [Before (L24618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24618)

```diff
-       const XC = AC.iZ.ooC(vC);
+       const es = Ks.YC.GTs(vs);
```

#### 2810. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24623` → after: `L24700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24700) · [Before (L24623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24623)

```diff
-           const CC = LC[0] * QC.d.friction(IC.friction.exp * DC),
+           const ss = Fs[0] * Os.b.friction(xs.friction.exp * Qs),
```

#### 2811. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24625` → after: `L24702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24702) · [Before (L24625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24625)

```diff
-           Math.abs(CC) > Math.abs(lC) ? LC[0] = CC : LC[0] = lC, LC[0] += IC.angle.def
+           Math.abs(ss) > Math.abs(fs) ? Fs[0] = ss : Fs[0] = fs, Fs[0] += xs.angle.def
```

#### 2812. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24629-L24632` → after: `L24706-L24709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24706-L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24706-L24709) · [Before (L24629-L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24629-L24632)

```diff
-           const PC = AC.iZ.getState(vC, "meshRotation"),
-             KC = PC.uc ? (0, bC.getRemoteTargetHeading)(AC, PC) : PC.renderRotation[1],
-             hC = (0, kC.Pb)(KC);
-           hC[1] = -IC.vel.vert;
+           const Ds = Ks.YC.getState(vs, "meshRotation"),
+             ls = Ds.CH ? (0, Us.getRemoteTargetHeading)(Ks, Ds) : Ds.renderRotation[1],
+             as = (0, Bs.Zb)(ls);
+           as[1] = -xs.vel.vert;
```

#### 2813. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24634` → after: `L24711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24711) · [Before (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24634)

```diff
-             yC = AC.iZ.RY(vC);
+             Ms = Ks.YC.yX(vs);
```

#### 2814. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24636` → after: `L24713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24713) · [Before (L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24636)

```diff
-           if (yC ? iC = yC.Zy : (aC().sub(UC, rC, CC.lastPos), aC().scale(UC, UC, lC > 0 ? 1 / lC : 0), iC = UC), oC = aC().dot(iC, hC) * IC.vel.self * DC, LC[0] > IC.angle.softMax && LC.at(-3) > IC.angle.softMax) {
+           if (Ms ? ys = Ms.vM : (ws().sub(rs, As, ss.lastPos), ws().scale(rs, rs, fs > 0 ? 1 / fs : 0), ys = rs), Ts = ws().dot(ys, as) * xs.vel.self * Qs, Fs[0] > xs.angle.softMax && Fs.at(-3) > xs.angle.softMax) {
```

#### 2815. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24641` → after: `L24718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24718) · [Before (L24641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24641)

```diff
-           oC = (0, QC.g)(oC, -XC, XC), LC[0] += oC
+           Ts = (0, Os.d)(Ts, -es, es), Fs[0] += Ts
```

#### 2816. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24643-L24645` → after: `L24720-L24722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24720-L24722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24720-L24722) · [Before (L24643-L24645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24643-L24645)

```diff
-         const PC = 2 * (0, QC.g)(LC[0] - IC.angle.def, 0, .5),
-           KC = (0, QC.g)(oC, 0, 1) + PC;
-         iC = (0, QC.B)(dC / CC.bones.skeleLen, 0, KC)
+         const Ds = 2 * (0, Os.d)(Fs[0] - xs.angle.def, 0, .5),
+           ls = (0, Os.d)(Ts, 0, 1) + Ds;
+         ys = (0, Os.n)(Is / ss.bones.skeleLen, 0, ls)
```

#### 2817. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24647-L24648` → after: `L24724-L24725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24724-L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24724-L24725) · [Before (L24647-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24647-L24648)

```diff
-       LC[0] += jC.noise2D(CC.windX, oC) * IC.vel.wind * DC, LC[0] = (0, QC.g)(LC[0], IC.angle.min, IC.angle.max);
-       for (let aC = LC.length - 3; aC > 0; aC -= 3) LC[aC] = (0, QC.B)(LC[aC], LC[aC - 3] - iC, PC);
+       Fs[0] += hs.noise2D(ss.windX, Ts) * xs.vel.wind * Qs, Fs[0] = (0, Os.d)(Fs[0], xs.angle.min, xs.angle.max);
+       for (let ws = Fs.length - 3; ws > 0; ws -= 3) Fs[ws] = (0, Os.n)(Fs[ws], Fs[ws - 3] - ys, Ds);
```

#### 2818. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24656` → after: `L24733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24733) · [Before (L24656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24656)

```diff
-       const oC = CC.iZ.getState(DC, "cape"),
+       const Ts = ss.YC.getState(Qs, "cape"),
```

#### 2819. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24662` → after: `L24739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24739) · [Before (L24662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24662)

```diff
-       } = CC.iZ.ooC(DC), AC = "gliding" === PC || "sleeping" === PC, KC = AC ? 0 : IC.angle.def, LC = AC ? 0 : dC / oC.bones.skeleLen, vC = AC ? 0 : Math.sin(Math.abs(CC.iZ.getState(DC, "updateWalkingState").walkingAngle)) * MC;
+       } = ss.YC.GTs(Qs), Ks = "gliding" === Ds || "sleeping" === Ds, ls = Ks ? 0 : xs.angle.def, Fs = Ks ? 0 : Is / Ts.bones.skeleLen, vs = Ks ? 0 : Math.sin(Math.abs(ss.YC.getState(Qs, "updateWalkingState").walkingAngle)) * ps;
```

#### 2820. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24673` → after: `L24750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24750) · [Before (L24673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24673)

```diff
-   40971: (CC, DC, lC) => {
+   40923: (ss, Qs, fs) => {
```

#### 2821. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24677-L24678` → after: `L24754-L24755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24754-L24755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24754-L24755) · [Before (L24677-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24677-L24678)

```diff
-     var oC = lC(39884),
-       aC = lC(2536);
+     var Ts = fs(39791),
+       ws = fs(2421);
```

#### 2822. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24687-L24688` → after: `L24764-L24765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24764-L24765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24764-L24765) · [Before (L24687-L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24687-L24688)

```diff
-         bZ: function(CC, DC) {},
-         VJ: null,
+         zC: function(ss, Qs) {},
+         Bx: null,
```

#### 2823. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24691-L24693` → after: `L24768-L24770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24768-L24770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24768-L24770) · [Before (L24691-L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24691-L24693)

```diff
-             const DC = PC.UH,
-               lC = CC.iZ.RY(DC);
-             lC.preventFallOffEdge && !PC._preventFallOffLastTick && (0, aC.Xx)();
+             const Qs = Ds.tV,
+               fs = ss.YC.yX(Qs);
+             fs.preventFallOffEdge && !Ds._preventFallOffLastTick && (0, ws.yG)();
```

#### 2824. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24698` → after: `L24775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24775) · [Before (L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24698)

```diff
-             } = CC.iZ.ooC(DC), vC = (0, oC.h)(AC, KC, LC, PC._preventFallOffLastTick);
+             } = ss.YC.GTs(Qs), vs = (0, Ts.j)(Ks, ls, Fs, Ds._preventFallOffLastTick);
```

#### 2825. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24705` → after: `L24782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24782) · [Before (L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24705)

```diff
-   40962: (CC, DC, lC) => {
+   40919: (ss, Qs, fs) => {
```

#### 2826. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24710` → after: `L24787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24787) · [Before (L24710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24710)

```diff
-     var oC = lC(40968);
+     var Ts = fs(40921);
```

#### 2827. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24720-L24721` → after: `L24797-L24798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24797-L24798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24797-L24798) · [Before (L24720-L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24720-L24721)

```diff
-         bZ: function(CC, DC) {},
-         VJ: function(CC, DC) {},
+         zC: function(ss, Qs) {},
+         Bx: function(ss, Qs) {},
```

#### 2828. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24725` → after: `L24802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24802) · [Before (L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24725)

```diff
-             oC.length && CC.iZ.WH(oC[0].UH, "doOnFirstTick")
+             Ts.length && ss.YC.rV(Ts[0].tV, "doOnFirstTick")
```

#### 2829. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24735` → after: `L24812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24812) · [Before (L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24735)

```diff
-   40974: (CC, DC, lC) => {
+   40925: (ss, Qs, fs) => {
```

#### 2830. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24739-L24750` → after: `L24816-L24827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24816-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24816-L24827) · [Before (L24739-L24750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24739-L24750)

```diff
-     var oC = lC(29),
-       aC = lC(10211),
-       PC = lC(38541),
-       AC = lC(368),
-       KC = lC(39332),
-       LC = lC(40977),
-       vC = lC(40820),
-       bC = lC(40826),
-       cC = lC(40980),
-       hC = lC(39235),
-       kC = lC(22),
-       QC = lC(38059);
+     var Ts = fs(28),
+       ws = fs(10207),
+       Ds = fs(38494),
+       Ks = fs(340),
+       ls = fs(39237),
+       Fs = fs(40929),
+       vs = fs(40764),
+       Us = fs(40771),
+       Hs = fs(40932),
+       as = fs(39139),
+       Bs = fs(20),
+       Os = fs(37993);
```

#### 2831. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24768-L24769` → after: `L24845-L24846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24845-L24846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24845-L24846) · [Before (L24768-L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24768-L24769)

```diff
-             const DC = (0, LC.C)(CC.content).substring(0, lC - aC),
-               PC = (0, LC.D)(CC.content) ? {
+             const Qs = (0, Fs.s)(ss.content).substring(0, fs - ws),
+               Ds = (0, Fs.u)(ss.content) ? {
```

#### 2832. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24792` → after: `L24869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24869) · [Before (L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24792)

```diff
-             for (const CC of PC.items)(0, LC.t)(CC.content, CC.sizeCache.x, PC.y, PC.height, oC, CC.sizeCache.width, aC);
+             for (const ss of Ds.items)(0, Fs.k)(ss.content, ss.sizeCache.x, Ds.y, Ds.height, Ts, ss.sizeCache.width, ws);
```

#### 2833. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24796-L24797` → after: `L24873-L24874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24873-L24874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24873-L24874) · [Before (L24796-L24797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24796-L24797)

```diff
-             CC.items.length > 0 && (0, LC.x)(CC.items.map((CC => CC.content)), 0, CC.y, CC.height, oC, aC)
-           }(0, vC.p)(oC)
+             ss.items.length > 0 && (0, Fs.n)(ss.items.map((ss => ss.content)), 0, ss.y, ss.height, Ts, ws)
+           }(0, vs.l)(Ts)
```

#### 2834. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24801` → after: `L24878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24878) · [Before (L24801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24801)

```diff
-         CC.iZ.YlC(DC.planeEId) || function(DC) {
+         ss.YC.MTs(Qs.planeEId) || function(Qs) {
```

#### 2835. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24806` → after: `L24883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24883) · [Before (L24806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24806)

```diff
-           } = (0, LC.p)(CC, DC.UH, `${DC.UH}MultilineText`);
+           } = (0, Fs.j)(ss, Qs.tV, `${Qs.tV}MultilineText`);
```

#### 2836. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24811` → after: `L24888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24888) · [Before (L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24811)

```diff
-             lC = LC.g.VERTICAL_PADDING;
+             fs = Fs.f.VERTICAL_PADDING;
```

#### 2837. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24814-L24815` → after: `L24891-L24892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24891-L24892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24891-L24892) · [Before (L24814-L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24814-L24815)

```diff
-               PC = aC.width + 2 * LC.g.HORIZONTAL_PADDING;
-             DC = Math.max(DC, PC), lC += aC.height + LC.g.LINE_SPACING
+               Ds = ws.width + 2 * Fs.f.HORIZONTAL_PADDING;
+             Qs = Math.max(Qs, Ds), fs += ws.height + Fs.f.LINE_SPACING
```

#### 2838. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24822` → after: `L24899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24899) · [Before (L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24822)

```diff
-         (0, KC.F)(DC.texture, oC.width, oC.height), DC.plane.xc.set(oC.width * LC.g.TEXT_PLANE_RATIO, oC.height * LC.g.TEXT_PLANE_RATIO, 1), RC(DC, oC), DC.sizeCache = oC
+         (0, ls.y)(Qs.texture, Ts.width, Ts.height), Qs.plane.cH.set(Ts.width * Fs.f.TEXT_PLANE_RATIO, Ts.height * Fs.f.TEXT_PLANE_RATIO, 1), ns(Qs, Ts), Qs.sizeCache = Ts
```

#### 2839. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24836` → after: `L24913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24913) · [Before (L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24836)

```diff
-         if ((0, bC.e)(CC)) return void(DC.newMessageWhileLost ||= !aC);
+         if ((0, Us.c)(ss)) return void(Qs.newMessageWhileLost ||= !ws);
```

#### 2840. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24844-L24845` → after: `L24921-L24922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24921-L24922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24921-L24922) · [Before (L24844-L24845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24844-L24845)

```diff
-           const DC = (0, LC.A)(CC.content, LC.g.DEFAULT_FONT_SIZE),
-             lC = (0, LC.G)(),
+           const Qs = (0, Fs.q)(ss.content, Fs.f.DEFAULT_FONT_SIZE),
+             fs = (0, Fs.y)(),
```

#### 2841. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24853-L24854` → after: `L24930-L24931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24930-L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24930-L24931) · [Before (L24853-L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24853-L24854)

```diff
-             if ((0, LC.D)(PC)) {
-               const CC = (0, LC.C)(PC);
+             if ((0, Fs.u)(Ds)) {
+               const ss = (0, Fs.s)(Ds);
```

#### 2842. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24867-L24868` → after: `L24944-L24945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24944-L24945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24944-L24945) · [Before (L24867-L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24867-L24868)

```diff
-                 lC = oC[oC.length - 1].items.reduce(((CC, DC) => CC + ((0, LC.D)(DC.content) ? (0, QC.b)((0, LC.C)(DC.content)) : DC.numCharacters)), 0),
-                 aC = (0, QC.c)(CC, lC);
+                 fs = Ts[Ts.length - 1].items.reduce(((ss, Qs) => ss + ((0, Fs.u)(Qs.content) ? (0, Os.d)((0, Fs.s)(Qs.content)) : Qs.numCharacters)), 0),
+                 ws = (0, Os.f)(ss, fs);
```

#### 2843. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24887` → after: `L24964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24964) · [Before (L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24887)

```diff
-           let aC = LC.g.VERTICAL_PADDING / 2;
+           let ws = Fs.f.VERTICAL_PADDING / 2;
```

#### 2844. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24894` → after: `L24971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24971) · [Before (L24894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24894)

```diff
-               } = (0, LC.k)(PC.items.map((CC => CC.content)), lC);
+               } = (0, Fs.g)(Ds.items.map((ss => ss.content)), fs);
```

#### 2845. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24896` → after: `L24973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24973) · [Before (L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24896)

```diff
-               PC.width = CC, PC.height = DC, PC.y = aC, aC += DC + LC.g.LINE_SPACING
+               Ds.width = ss, Ds.height = Qs, Ds.y = ws, ws += Qs + Fs.f.LINE_SPACING
```

#### 2846. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24901` → after: `L24978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24978) · [Before (L24901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24901)

```diff
-             animateInDelay: LC.g.ANIMATE_IN_DELAY
+             animateInDelay: Fs.f.ANIMATE_IN_DELAY
```

#### 2847. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24906` → after: `L24983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24983) · [Before (L24906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24906)

```diff
-             for (const CC of lC.items)(0, LC.D)(CC.content) ? DC += (0, LC.C)(CC.content).length : DC += 1;
+             for (const ss of fs.items)(0, Fs.u)(ss.content) ? Qs += (0, Fs.s)(ss.content).length : Qs += 1;
```

#### 2848. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24909-L24910` → after: `L24986-L24987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24986-L24987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24986-L24987) · [Before (L24909-L24910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24909-L24910)

```diff
-         const vC = (0, KC.g)(DC.texture);
-         vC.clearRect(0, 0, DC.sizeCache.width, DC.sizeCache.height), vC.fillStyle = null !== (oC = DC.processedTextBox.backgroundColor) && void 0 !== oC ? oC : "#22283b", vC.fillRect(0, 0, DC.sizeCache.width, DC.sizeCache.height), DC.drawnCharCount > 0 ? lC(DC, rC(DC.processedTex … [truncated]
+         const vs = (0, ls.k)(Qs.texture);
+         vs.clearRect(0, 0, Qs.sizeCache.width, Qs.sizeCache.height), vs.fillStyle = null !== (Ts = Qs.processedTextBox.backgroundColor) && void 0 !== Ts ? Ts : "#22283b", vs.fillRect(0, 0, Qs.sizeCache.width, Qs.sizeCache.height), Qs.drawnCharCount > 0 ? fs(Qs, As(Qs.processedTex … [truncated]
```

#### 2849. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24915-L24918` → after: `L24992-L24995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24992-L24995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24992-L24995) · [Before (L24915-L24918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24915-L24918)

```diff
-         const hC = CC.iZ.toC(DC.planeEId);
-         let kC = null !== (oC = DC.yOffset) && void 0 !== oC ? oC : 2.1;
-         const QC = CC.iZ.ZE(DC.UH),
-           rC = CC.iZ.ZE(CC.GV);
+         const as = ss.YC.Kws(Qs.planeEId);
+         let Bs = null !== (Ts = Qs.yOffset) && void 0 !== Ts ? Ts : 2.1;
+         const Os = ss.YC.oN(Qs.tV),
+           As = ss.YC.oN(ss.qm);
```

#### 2850. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24922` → after: `L24999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L24999) · [Before (L24922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24922)

```diff
-           const DC = CC.camera.Z5();
+           const Qs = ss.camera.W8();
```

#### 2851. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24928` → after: `L25005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25005) · [Before (L24928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24928)

```diff
-           xC = null !== (aC = DC.xOffset) && void 0 !== aC ? aC : .6;
+           cs = null !== (ws = Qs.xOffset) && void 0 !== ws ? ws : .6;
```

#### 2852. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24932` → after: `L25009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25009) · [Before (L24932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24932)

```diff
-           const CC = xC + lC.width * LC.g.TEXT_PLANE_RATIO / 2;
+           const ss = cs + fs.width * Fs.f.TEXT_PLANE_RATIO / 2;
```

#### 2853. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24935-L24937` → after: `L25012-L25014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25012-L25014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25012-L25014) · [Before (L24935-L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24935-L24937)

```diff
-         const uC = CC.iZ.ooC(DC.UH);
-         kC += null !== (PC = null === uC || void 0 === uC || null === (AC = uC.meshOffset) || void 0 === AC ? void 0 : AC[1]) && void 0 !== PC ? PC : 0, nC += null !== (KC = null === uC || void 0 === uC || null === (vC = uC.meshOffset) || void 0 === vC ? void 0 : vC[0]) && void 0 … [truncated]
-         kC -= lC.height * LC.g.TEXT_PLANE_RATIO / 2, CC.iZ.YlC(DC.planeEId) && (hC.offset[1] = kC, hC.offset[0] = nC, hC.offset[2] = wC)
+         const ks = ss.YC.GTs(Qs.tV);
+         Bs += null !== (Ds = null === ks || void 0 === ks || null === (Ks = ks.meshOffset) || void 0 === Ks ? void 0 : Ks[1]) && void 0 !== Ds ? Ds : 0, Gs += null !== (ls = null === ks || void 0 === ks || null === (vs = ks.meshOffset) || void 0 === vs ? void 0 : vs[0]) && void 0 … [truncated]
+         Bs -= fs.height * Fs.f.TEXT_PLANE_RATIO / 2, ss.YC.MTs(Qs.planeEId) && (as.offset[1] = Bs, as.offset[0] = Gs, as.offset[2] = Cs)
```

#### 2854. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24941` → after: `L25018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25018) · [Before (L24941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24941)

```diff
-         return CC.iZ.YlC(DC.planeEId) ? (DC.missingPlaneLogged = !1, DC.plane) : (DC.missingPlaneLogged || (0, bC.e)(CC) || (DC.missingPlaneLogged = !0, console.error("planeEId mesh did not exist")), null)
+         return ss.YC.MTs(Qs.planeEId) ? (Qs.missingPlaneLogged = !1, Qs.plane) : (Qs.missingPlaneLogged || (0, Us.c)(ss) || (Qs.missingPlaneLogged = !0, console.error("planeEId mesh did not exist")), null)
```

#### 2855. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24945` → after: `L25022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25022) · [Before (L24945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24945)

```diff
-         const lC = CC.iZ.getState(DC.UH, "hidingMeshManager");
+         const fs = ss.YC.getState(Qs.tV, "hidingMeshManager");
```

#### 2856. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24948-L24949` → after: `L25025-L25026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25025-L25026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25025-L25026) · [Before (L24948-L24949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24948-L24949)

```diff
-       return (0, bC.g)(CC.wc.YV(), (() => {
-         for (const lC of CC.iZ.ZH(DC)) {
+       return (0, Us.d)(ss.jH.Rm(), (() => {
+         for (const fs of ss.YC.hV(Qs)) {
```

#### 2857. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24979-L24982` → after: `L25056-L25059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25056-L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25056-L25059) · [Before (L24979-L24982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24979-L24982)

```diff
-         bZ: function(DC, lC) {
-           lC._visibilityCombinator = new PC.e((DC => {
-             (0, hC.n)(CC, lC.planeEId, DC)
-           })), lC.hideNametagSub = oC.h.subscribe("appManagerUpdated|areNametagsHidden", (CC => {
+         zC: function(Qs, fs) {
+           fs._visibilityCombinator = new Ds.b((Qs => {
+             (0, as.r)(ss, fs.planeEId, Qs)
+           })), fs.hideNametagSub = Ts.k.subscribe("appManagerUpdated|areNametagsHidden", (ss => {
```

#### 2858. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24984` → after: `L25061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25061) · [Before (L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24984)

```diff
-           })), lC._visibilityCombinator.setBooleanType("multilineTextBoxEnabled", !kC.e.get("areNametagsHidden")), xC(lC), lC.textBoxSub = oC.h.subscribe(`otherEntitySettingsClientifiedEId|${DC}|multilineTextBox`, (CC => {
+           })), fs._visibilityCombinator.setBooleanType("multilineTextBoxEnabled", !Bs.d.get("areNametagsHidden")), cs(fs), fs.textBoxSub = Ts.k.subscribe(`otherEntitySettingsClientifiedEId|${Qs}|multilineTextBox`, (ss => {
```

#### 2859. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24987` → after: `L25064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25064) · [Before (L24987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24987)

```diff
-           lC.unsubscribeKeyPromptChanges = (0, aC.o)((() => {
+           fs.unsubscribeKeyPromptChanges = (0, ws.s)((() => {
```

#### 2860. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24989-L24990` → after: `L25066-L25067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25066-L25067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25066-L25067) · [Before (L24989-L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24989-L24990)

```diff
-             null !== (CC = lC.textBox) && void 0 !== CC && null !== (DC = CC.content) && void 0 !== DC && DC.some(AC.ub) && XC(lC, !0)
-           })), CC.GV in CC.gy && DC in CC.gy[CC.GV] && "multilineTextBox" in CC.gy[CC.GV][DC] && (lC.textBox = CC.gy[CC.GV][DC].multilineTextBox), XC(lC)
+             null !== (ss = fs.textBox) && void 0 !== ss && null !== (Qs = ss.content) && void 0 !== Qs && Qs.some(Ks.Nb) && es(fs, !0)
+           })), ss.qm in ss.pM && Qs in ss.pM[ss.qm] && "multilineTextBox" in ss.pM[ss.qm][Qs] && (fs.textBox = ss.pM[ss.qm][Qs].multilineTextBox), es(fs)
```

#### 2861. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24996` → after: `L25073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25073) · [Before (L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24996)

```diff
-             lC && ((0, LC.K)(lC, (0, cC.s)(null === (oC = aC.textBox) || void 0 === oC ? void 0 : oC.visibleThroughWalls, CC.vx.canSeeNametagsThroughWalls)), xC(aC), null !== aC.timeSinceAnimationStart && aC.textBox && (aC.timeSinceAnimationStart += DC, aC.toDrawCharCount = Math. … [truncated]
+             fs && ((0, Fs.C)(fs, (0, Hs.z)(null === (Ts = ws.textBox) || void 0 === Ts ? void 0 : Ts.visibleThroughWalls, ss.aG.canSeeNametagsThroughWalls)), cs(ws), null !== ws.timeSinceAnimationStart && ws.textBox && (ws.timeSinceAnimationStart += Qs, ws.toDrawCharCount = Math. … [truncated]
```

#### 2862. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24999` → after: `L25076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25076) · [Before (L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L24999)

```diff
-         xZ: function(DC, lC) {
+         gC: function(Qs, fs) {
```

#### 2863. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25005-L25007` → after: `L25082-L25084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25082-L25084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25082-L25084) · [Before (L25005-L25007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25005-L25007)

```diff
-               const lC = (0, LC.K)(DC, (0, cC.s)(null === (oC = aC.textBox) || void 0 === oC ? void 0 : oC.visibleThroughWalls, CC.vx.canSeeNametagsThroughWalls)),
-                 PC = (0, cC.w)(CC, aC.UH, aC.planeEId, lC);
-               (0, cC.m)(CC, aC.planeEId), DC.xc.set(aC.sizeCache.width * LC.g.TEXT_PLANE_RATIO * PC, aC.sizeCache.height * LC.g.TEXT_PLANE_RATIO * PC, 1)
+               const fs = (0, Fs.C)(Qs, (0, Hs.z)(null === (Ts = ws.textBox) || void 0 === Ts ? void 0 : Ts.visibleThroughWalls, ss.aG.canSeeNametagsThroughWalls)),
+                 Ds = (0, Hs.C)(ss, ws.tV, ws.planeEId, fs);
+               (0, Hs.p)(ss, ws.planeEId), Qs.cH.set(ws.sizeCache.width * Fs.f.TEXT_PLANE_RATIO * Ds, ws.sizeCache.height * Fs.f.TEXT_PLANE_RATIO * Ds, 1)
```

#### 2864. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25011` → after: `L25088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25088) · [Before (L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25011)

```diff
-         VJ: function(DC, lC) {
+         Bx: function(Qs, fs) {
```

#### 2865. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25013` → after: `L25090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25090) · [Before (L25013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25013)

```diff
-           CC.iZ.deleteEntity(lC.planeEId), oC.h.unsubscribe(lC.textBoxSub), oC.h.unsubscribe(lC.hideNametagSub), null === (aC = lC.unsubscribeKeyPromptChanges) || void 0 === aC || aC.call(lC)
+           ss.YC.deleteEntity(fs.planeEId), Ts.k.unsubscribe(fs.textBoxSub), Ts.k.unsubscribe(fs.hideNametagSub), null === (ws = fs.unsubscribeKeyPromptChanges) || void 0 === ws || ws.call(fs)
```

#### 2866. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25018` → after: `L25095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25095) · [Before (L25018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25018)

```diff
-   40982: (CC, DC, lC) => {
+   40941: (ss, Qs, fs) => {
```

#### 2867. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25022` → after: `L25099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25099) · [Before (L25022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25022)

```diff
-     var oC = lC(393),
+     var Ts = fs(363),
```

#### 2868. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25024-L25052` → after: `L25101-L25129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25101-L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25101-L25129) · [Before (L25024-L25052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25024-L25052)

```diff
-       PC = lC(39332),
-       AC = lC(40434),
-       KC = lC(39401),
-       LC = lC(40980),
-       vC = lC(40459),
-       bC = lC(29),
-       cC = lC(10211),
-       hC = lC(368),
-       kC = lC(682),
-       QC = lC(40995),
-       rC = lC(2551),
-       yC = lC(125),
-       iC = lC(38498),
-       XC = lC(40543),
-       RC = lC(38541),
-       EC = lC(38808),
- ... (13 more removed lines; see GitHub link above)
+       Ds = fs(39237),
+       Ks = fs(40371),
+       ls = fs(39307),
+       Fs = fs(40932),
+       vs = fs(40397),
+       Us = fs(28),
+       Hs = fs(10207),
+       as = fs(340),
+       Bs = fs(629),
+       Os = fs(40955),
+       As = fs(2438),
+       Ms = fs(101),
+       ys = fs(38455),
+       es = fs(40483),
+       ns = fs(38494),
+       Ns = fs(38734),
+ ... (13 more added lines; see GitHub link above)
```

#### 2869. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25069` → after: `L25146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25146) · [Before (L25069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25069)

```diff
-         return Number.isFinite(lC) && lC > 0 ? lC : DC
+         return Number.isFinite(fs) && fs > 0 ? fs : Qs
```

#### 2870. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25083` → after: `L25160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25160) · [Before (L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25083)

```diff
-         const oC = null !== (lC = CC.applyTo) && void 0 !== lC ? lC : "both";
+         const Ts = null !== (fs = ss.applyTo) && void 0 !== fs ? fs : "both";
```

#### 2871. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25089` → after: `L25166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25166) · [Before (L25089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25089)

```diff
-         return "glow" === CC.style ? 3 * DC : Math.ceil(DC / 2) + 1
+         return "glow" === ss.style ? 3 * Qs : Math.ceil(Qs / 2) + 1
```

#### 2872. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25103` → after: `L25180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25180) · [Before (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25103)

```diff
-         return Math.round(aC().rL(CC.iZ.ZE(CC.GV), CC.iZ.ZE(DC)))
+         return Math.round(ws().NF(ss.YC.oN(ss.qm), ss.YC.oN(Qs)))
```

#### 2873. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25107` → after: `L25184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25184) · [Before (L25107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25107)

```diff
-         const DC = WC(CC.UH),
+         const Qs = bs(ss.tV),
```

#### 2874. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25113-L25114` → after: `L25190-L25191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25190-L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25190-L25191) · [Before (L25113-L25114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25113-L25114)

```diff
-         const lC = (0, rC.d)();
-         return DC !== CC.GV && "Player" === lC.getLifeformType(DC) && (0, nC.e)(lC.getRawEntityName(DC), uC.e.shown)
+         const fs = (0, As.e)();
+         return Qs !== ss.qm && "Player" === fs.getLifeformType(Qs) && (0, Gs.f)(fs.getRawEntityName(Qs), ks.d.shown)
```

#### 2875. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25120-L25122` → after: `L25197-L25199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25197-L25199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25197-L25199) · [Before (L25120-L25122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25120-L25122)

```diff
-         const lC = (0, xC.k)(CC.content, (0, xC.G)()),
-           aC = (0, xC.k)(CC.subtitle, (0, xC.G)()),
-           PC = (0, xC.o)(DC),
+         const fs = (0, cs.g)(ss.content, (0, cs.y)()),
+           ws = (0, cs.g)(ss.subtitle, (0, cs.y)()),
+           Ds = (0, cs.i)(Qs),
```

#### 2876. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25125` → after: `L25202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25202) · [Before (L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25125)

```diff
-           LC = Math.max(xC.g.VERTICAL_PADDING, function(CC) {
+           Fs = Math.max(cs.f.VERTICAL_PADDING, function(ss) {
```

#### 2877. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25127` → after: `L25204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25204) · [Before (L25127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25127)

```diff
-             return "never" === (null !== (DC = null === (lC = CC.healthbar) || void 0 === lC ? void 0 : lC.display) && void 0 !== DC ? DC : "onDamage") ? 0 : oC(CC) + VC(CC)
+             return "never" === (null !== (Qs = null === (fs = ss.healthbar) || void 0 === fs ? void 0 : fs.display) && void 0 !== Qs ? Qs : "onDamage") ? 0 : Ts(ss) + Ys(ss)
```

#### 2878. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25132` → after: `L25209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25209) · [Before (L25132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25132)

```diff
-           return DC ? OC(DC) + xC.g.HORIZONTAL_PADDING / 2 : 0
+           return Qs ? zs(Qs) + cs.f.HORIZONTAL_PADDING / 2 : 0
```

#### 2879. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25135` → after: `L25212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25212) · [Before (L25135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25135)

```diff
-           const CC = Math.max(lC.width, aC.width) + xC.g.HORIZONTAL_PADDING;
+           const ss = Math.max(fs.width, ws.width) + cs.f.HORIZONTAL_PADDING;
```

#### 2880. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25146` → after: `L25223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25223) · [Before (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25146)

```diff
-           vC = (0, PC.g)(LC),
+           vs = (0, Ds.k)(Fs),
```

#### 2881. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25157-L25160` → after: `L25234-L25237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25234-L25237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25234-L25237) · [Before (L25157-L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25157-L25160)

```diff
-               cC = BC.e.getTexture(KC, sC.e.ICON).url,
-               hC = new Image;
-             hC.src = cC, hC.onload = () => {
-               lC.nameTagId === bC && (vC.imageSmoothingEnabled = !1, vC.drawImage(hC, oC, PC, 64, 64), (0, jC.p)(LC))
+               Hs = Ls.d.getTexture(ls, ds.i.ICON).url,
+               as = new Image;
+             as.src = Hs, as.onload = () => {
+               fs.nameTagId === Us && (vs.imageSmoothingEnabled = !1, vs.drawImage(as, Ts, Ds, 64, 64), (0, hs.l)(Fs))
```

#### 2882. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25165-L25166` → after: `L25242-L25243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25242-L25243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25242-L25243) · [Before (L25165-L25166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25165-L25166)

```diff
-           hC = Math.max(KC.width.content, KC.width.subtitle),
-           kC = (KC.width.full - hC) / 2,
+           as = Math.max(ls.width.content, ls.width.subtitle),
+           Bs = (ls.width.full - as) / 2,
```

#### 2883. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25170-L25172` → after: `L25247-L25249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25247-L25249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25247-L25249) · [Before (L25170-L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25170-L25172)

```diff
-         vC.fillRect(kC, rC, hC, KC.height.content);
-         const yC = (KC.width.full - KC.width.content) / 2 + xC.g.HORIZONTAL_PADDING / 2;
-         if ((0, xC.x)(CC.content, yC, rC, KC.height.content, LC, cC), CC.subtitle) {
+         vs.fillRect(Bs, As, as, ls.height.content);
+         const Ms = (ls.width.full - ls.width.content) / 2 + cs.f.HORIZONTAL_PADDING / 2;
+         if ((0, cs.n)(ss.content, Ms, As, ls.height.content, Fs, Hs), ss.subtitle) {
```

#### 2884. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25174-L25175` → after: `L25251-L25252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25251-L25252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25251-L25252) · [Before (L25174-L25175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25174-L25175)

```diff
-           const DC = (KC.width.full - KC.width.subtitle) / 2 + xC.g.HORIZONTAL_PADDING / 2;
-           vC.fillStyle = CC.subtitleBackgroundColor, vC.fillRect(kC, rC, hC, KC.height.subtitle), (0, xC.x)(CC.subtitle, DC, rC, KC.height.subtitle, LC, cC)
+           const Qs = (ls.width.full - ls.width.subtitle) / 2 + cs.f.HORIZONTAL_PADDING / 2;
+           vs.fillStyle = ss.subtitleBackgroundColor, vs.fillRect(Bs, As, as, ls.height.subtitle), (0, cs.n)(ss.subtitle, Qs, As, ls.height.subtitle, Fs, Hs)
```

#### 2885. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25186` → after: `L25263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25263) · [Before (L25186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25186)

```diff
-             cC = Math.round(hC * bC),
+             Hs = Math.round(as * Us),
```

#### 2886. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25188` → after: `L25265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25265) · [Before (L25188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25188)

```diff
-           QC && (vC.fillStyle = QC, vC.fillRect(PC, LC, hC, lC)), vC.fillStyle = function(CC, lC) {
+           Os && (vs.fillStyle = Os, vs.fillRect(Ds, Fs, as, fs)), vs.fillStyle = function(ss, fs) {
```

#### 2887. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25192` → after: `L25269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25269) · [Before (L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25192)

```diff
-             const PC = [...aC && aC.length > 0 ? aC : DC].sort(((CC, DC) => CC.healthFraction - DC.healthFraction)),
+             const Ds = [...ws && ws.length > 0 ? ws : Qs].sort(((ss, Qs) => ss.healthFraction - Qs.healthFraction)),
```

#### 2888. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25194` → after: `L25271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25271) · [Before (L25194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25194)

```diff
-             return (null !== AC && void 0 !== AC ? AC : PC[PC.length - 1]).colour
+             return (null !== Ks && void 0 !== Ks ? Ks : Ds[Ds.length - 1]).colour
```

#### 2889. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25208` → after: `L25285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25285) · [Before (L25208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25208)

```diff
-               width: hC,
+               width: as,
```

#### 2890. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25215` → after: `L25292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25292) · [Before (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25215)

```diff
-             width: hC,
+             width: as,
```

#### 2891. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25250` → after: `L25327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25327) · [Before (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25250)

```diff
-         }(0, jC.p)(LC)
+         }(0, hs.l)(Fs)
```

#### 2892. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25254` → after: `L25331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25331) · [Before (L25254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25254)

```diff
-         null !== DC.planeEId && (CC.iZ.deleteEntity(DC.planeEId), DC.planeEId = null, DC._planeMesh = null, DC._planeTexture = null, DC._lightState = null, DC._scaleX = NaN, DC._scaleY = NaN, DC._offsetY = NaN)
+         null !== Qs.planeEId && (ss.YC.deleteEntity(Qs.planeEId), Qs.planeEId = null, Qs._planeMesh = null, Qs._planeTexture = null, Qs._lightState = null, Qs._scaleX = NaN, Qs._scaleY = NaN, Qs._offsetY = NaN)
```

#### 2893. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25264-L25265` → after: `L25341-L25342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25341-L25342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25341-L25342) · [Before (L25264-L25265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25264-L25265)

```diff
-           } = (0, xC.p)(CC, DC.UH, `${DC.UH}NameTag`, 1, 1, !0);
-           DC.planeEId = lC, DC._planeMesh = oC, DC._planeTexture = PC, DC._lightState = AC, CC.iZ.toC(lC).WoC = (lC, oC) => {
+           } = (0, cs.j)(ss, Qs.tV, `${Qs.tV}NameTag`, 1, 1, !0);
+           Qs.planeEId = fs, Qs._planeMesh = Ts, Qs._planeTexture = Ds, Qs._lightState = Ks, ss.YC.Kws(fs).Bws = (fs, Ts) => {
```

#### 2894. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25268` → after: `L25345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25345) · [Before (L25268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25268)

```diff
-               const vC = null !== (lC = null === (oC = CC.gy[CC.GV][DC.UH]) || void 0 === oC ? void 0 : oC.meshScaling) && void 0 !== lC ? lC : {},
+               const vs = null !== (fs = null === (Ts = ss.pM[ss.qm][Qs.tV]) || void 0 === Ts ? void 0 : Ts.meshScaling) && void 0 !== fs ? fs : {},
```

#### 2895. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25271-L25274` → after: `L25348-L25351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25348-L25351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25348-L25351) · [Before (L25271-L25274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25271-L25274)

```diff
-                 hC = hD(DC.UH),
-                 kC = (0, rC.d)().J_(DC.UH);
-               let QC = (null !== (PC = DC.nameYOffset) && void 0 !== PC ? PC : MC.d) * kC;
-               const yC = CC.iZ.ooC(DC.UH);
+                 as = OQ(Qs.tV),
+                 Bs = (0, As.e)().A4(Qs.tV);
+               let Os = (null !== (Ds = Qs.nameYOffset) && void 0 !== Ds ? Ds : ps.b) * Bs;
+               const Ms = ss.YC.GTs(Qs.tV);
```

#### 2896. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25276` → after: `L25353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25353) · [Before (L25276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25276)

```diff
-                 const CC = (0, rC.d)().getLifeformType(DC.UH);
+                 const ss = (0, As.e)().getLifeformType(Qs.tV);
```

#### 2897. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25278` → after: `L25355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25355) · [Before (L25278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25278)

```diff
-                 if (null !== CC) QC += (null !== (iC = null === (RC = (0, XC.d)(CC).poseNameRise) || void 0 === RC ? void 0 : RC[yC.pose]) && void 0 !== iC ? iC : 0) * kC
+                 if (null !== ss) Os += (null !== (ys = null === (ns = (0, es.b)(ss).poseNameRise) || void 0 === ns ? void 0 : ns[Ms.pose]) && void 0 !== ys ? ys : 0) * Bs
```

#### 2898. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25280-L25281` → after: `L25357-L25358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25357-L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25357-L25358) · [Before (L25280-L25281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25280-L25281)

```diff
-               if (QC += null !== (AC = null === yC || void 0 === yC || null === (KC = yC.meshOffset) || void 0 === KC ? void 0 : KC[1]) && void 0 !== AC ? AC : 0, hC) {
-                 const lC = .23 * (aC().rL(CC.iZ.ZE(CC.GV), CC.iZ.ZE(DC.UH)) - LC.g) / LC.g;
+               if (Os += null !== (Ks = null === Ms || void 0 === Ms || null === (ls = Ms.meshOffset) || void 0 === ls ? void 0 : ls[1]) && void 0 !== Ks ? Ks : 0, as) {
+                 const fs = .23 * (ws().NF(ss.YC.oN(ss.qm), ss.YC.oN(Qs.tV)) - Fs.i) / Fs.i;
```

#### 2899. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25290-L25293` → after: `L25367-L25370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25367-L25370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25367-L25370) · [Before (L25290-L25293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25290-L25293)

```diff
-         (0, PC.F)(oC, AC.width, AC.height), DD(DC, xC.g.TEXT_PLANE_RATIO * AC.width, xC.g.TEXT_PLANE_RATIO * AC.height), DC._layoutHeight = xC.g.TEXT_PLANE_RATIO * AC.height;
-         const KC = (0, xC.k)(lC.content, (0, xC.G)()),
-           vC = (0, xC.k)(lC.subtitle, (0, xC.G)()),
-           bC = (0, xC.o)(DC.effects);
+         (0, Ds.y)(Ts, Ks.width, Ks.height), TQ(Qs, cs.f.TEXT_PLANE_RATIO * Ks.width, cs.f.TEXT_PLANE_RATIO * Ks.height), Qs._layoutHeight = cs.f.TEXT_PLANE_RATIO * Ks.height;
+         const ls = (0, cs.g)(fs.content, (0, cs.y)()),
+           vs = (0, cs.g)(fs.subtitle, (0, cs.y)()),
+           Us = (0, cs.i)(Qs.effects);
```

#### 2900. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25297-L25298` → after: `L25374-L25375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25374-L25375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25374-L25375) · [Before (L25297-L25298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25297-L25298)

```diff
-             content: KC.width + xC.g.HORIZONTAL_PADDING,
-             subtitle: vC.width + xC.g.HORIZONTAL_PADDING,
+             content: ls.width + cs.f.HORIZONTAL_PADDING,
+             subtitle: vs.width + cs.f.HORIZONTAL_PADDING,
```

#### 2901. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25311` → after: `L25388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25388) · [Before (L25311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25311)

```diff
-         const oC = QD(CC.UH, DC),
+         const Ts = MQ(ss.tV, Qs),
```

#### 2902. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25315-L25316` → after: `L25392-L25393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25392-L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25392-L25393) · [Before (L25315-L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25315-L25316)

```diff
-           PC = oC * xC.g.TEXT_PLANE_RATIO * aC.height.full;
-         return DD(CC, oC * xC.g.TEXT_PLANE_RATIO * aC.width.full * lC, PC * lC), PC
+           Ds = Ts * cs.f.TEXT_PLANE_RATIO * ws.height.full;
+         return TQ(ss, Ts * cs.f.TEXT_PLANE_RATIO * ws.width.full * fs, Ds * fs), Ds
```

#### 2903. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25320` → after: `L25397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25397) · [Before (L25320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25320)

```diff
-         CC._scaleX === DC && CC._scaleY === lC || (CC._scaleX = DC, CC._scaleY = lC, CC._planeMesh.xc.set(DC, lC, 1))
+         ss._scaleX === Qs && ss._scaleY === fs || (ss._scaleX = Qs, ss._scaleY = fs, ss._planeMesh.cH.set(Qs, fs, 1))
```

#### 2904. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25325` → after: `L25402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25402) · [Before (L25325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25325)

```diff
-         return null !== (DC = CC.name) && void 0 !== DC ? DC : (0, rC.d)().getEntityName(CC.UH, !yC.featureFlags.canSeeRealPlayerNames)
+         return null !== (Qs = ss.name) && void 0 !== Qs ? Qs : (0, As.e)().getEntityName(ss.tV, !Ms.featureFlags.canSeeRealPlayerNames)
```

#### 2905. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25334` → after: `L25411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25411) · [Before (L25334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25334)

```diff
-         if ((0, SC.e)(CC)) return;
+         if ((0, Zs.c)(ss)) return;
```

#### 2906. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25339` → after: `L25416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25416) · [Before (L25339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25339)

```diff
-           (DC = DC ? JSON.parse(JSON.stringify(DC)) : {}).content ? DC.content = (0, xC.A)(DC.content, xC.g.DEFAULT_FONT_SIZE) : DC.content = [{
+           (Qs = Qs ? JSON.parse(JSON.stringify(Qs)) : {}).content ? Qs.content = (0, cs.q)(Qs.content, cs.f.DEFAULT_FONT_SIZE) : Qs.content = [{
```

#### 2907. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25342-L25343` → after: `L25419-L25420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25419-L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25419-L25420) · [Before (L25342-L25343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25342-L25343)

```diff
-           const AC = (0, rC.d)().getPlayerRanks(CC).map((CC => kC.e[CC])).filter((CC => CC.nameTag && CC.visible)),
-             KC = "Player" === (0, rC.d)().getLifeformType(CC) ? (0, wC.i)(DC.backgroundColor) : null;
+           const Ks = (0, As.e)().getPlayerRanks(ss).map((ss => Bs.g[ss])).filter((ss => ss.nameTag && ss.visible)),
+             ls = "Player" === (0, As.e)().getLifeformType(ss) ? (0, Cs.j)(Qs.backgroundColor) : null;
```

#### 2908. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25345` → after: `L25422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25422) · [Before (L25345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25345)

```diff
-           const LC = kC.l[oC];
+           const Fs = Bs.q[Ts];
```

#### 2909. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25347` → after: `L25424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25424) · [Before (L25347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25347)

```diff
-             for (const vC of DC.content)(0, xC.D)(vC) && (vC.style ? (0, hC.Zb)(vC.style) || (vC.style.color = LC) : vC.style = {
+             for (const vs of Qs.content)(0, cs.u)(vs) && (vs.style ? (0, as.nc)(vs.style) || (vs.style.color = Fs) : vs.style = {
```

#### 2910. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25350` → after: `L25427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25427) · [Before (L25350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25350)

```diff
-           if (fC(CC) ? (DC.content.push(xC.d), GC.add(CC)) : GC.delete(CC), hD(CC)) {
+           if (Xs(ss) ? (Qs.content.push(cs.e), Rs.add(ss)) : Rs.delete(ss), OQ(ss)) {
```

#### 2911. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25353` → after: `L25430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25430) · [Before (L25353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25353)

```diff
-               str: ` ${lC}m`,
+               str: ` ${fs}m`,
```

#### 2912. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25359-L25360` → after: `L25436-L25437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25436-L25437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25436-L25437) · [Before (L25359-L25360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25359-L25360)

```diff
-           return DC.subtitle && (DC.subtitle = (0, xC.A)(DC.subtitle, xC.g.DEFAULT_SUBTITLE_FONT_SIZE)), DC.backgroundColor = null !== (aC = DC.backgroundColor) && void 0 !== aC ? aC : "#22283b", DC.subtitleBackgroundColor = null !== (PC = DC.subtitleBackgroundColor) && void 0 != … [truncated]
-         }(DC.UH, DC.nameTagInfo, lC, DC.nameColour);
+           return Qs.subtitle && (Qs.subtitle = (0, cs.q)(Qs.subtitle, cs.f.DEFAULT_SUBTITLE_FONT_SIZE)), Qs.backgroundColor = null !== (ws = Qs.backgroundColor) && void 0 !== ws ? ws : "#22283b", Qs.subtitleBackgroundColor = null !== (Ds = Qs.subtitleBackgroundColor) && void 0 != … [truncated]
+         }(Qs.tV, Qs.nameTagInfo, fs, Qs.nameColour);
```

#### 2913. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25363` → after: `L25440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25440) · [Before (L25363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25363)

```diff
-             const lC = (0, PC.g)(CC._planeTexture);
+             const fs = (0, Ds.k)(ss._planeTexture);
```

#### 2914. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25366-L25367` → after: `L25443-L25444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25443-L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25443-L25444) · [Before (L25366-L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25366-L25367)

```diff
-               const aC = null !== (lC = null === (oC = DC.healthbar) || void 0 === oC ? void 0 : oC.display) && void 0 !== lC ? lC : "onDamage";
-               return "never" === aC ? null : "always" === aC ? null !== (PC = CC.ka) && void 0 !== PC ? PC : 1 : CC.healthTimeout ? CC.ka : null;
+               const ws = null !== (fs = null === (Ts = Qs.healthbar) || void 0 === Ts ? void 0 : Ts.display) && void 0 !== fs ? fs : "onDamage";
+               return "never" === ws ? null : "always" === ws ? null !== (Ds = ss.Aw) && void 0 !== Ds ? Ds : 1 : ss.healthTimeout ? ss.Aw : null;
```

#### 2915. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25371-L25373` → after: `L25448-L25450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25448-L25450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25448-L25450) · [Before (L25371-L25373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25371-L25373)

```diff
-       }(0, nC.d)((() => {
-         for (const CC of gC) fC(CC.UH) !== GC.has(CC.UH) && AD(CC)
-       })), (0, wC.j)((() => {
+       }(0, Gs.c)((() => {
+         for (const ss of Ps) Xs(ss.tV) !== Rs.has(ss.tV) && FQ(ss)
+       })), (0, Cs.m)((() => {
```

#### 2916. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25375` → after: `L25452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25452) · [Before (L25375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25375)

```diff
-       })), (0, SC.g)(CC.wc.YV(), (() => {
+       })), (0, Zs.d)(ss.jH.Rm(), (() => {
```

#### 2917. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25389` → after: `L25466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25466) · [Before (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25389)

```diff
-         const oC = (0, rC.d)().getLifeformType(DC);
+         const Ts = (0, As.e)().getLifeformType(Qs);
```

#### 2918. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25391` → after: `L25468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25468) · [Before (L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25391)

```diff
-         return !!(null === (lC = CC.iZ.toC(DC)) || void 0 === lC ? void 0 : lC.XQ)
+         return !!(null === (fs = ss.YC.Kws(Qs)) || void 0 === fs ? void 0 : fs.aO)
```

#### 2919. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25399` → after: `L25476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25476) · [Before (L25399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25399)

```diff
-             CC.Br("Error updating a nametag", DC)
+             ss.nA("Error updating a nametag", Qs)
```

#### 2920. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25411` → after: `L25488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25488) · [Before (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25411)

```diff
-         return null !== (lC = CC.GV !== DC && (null === (oC = CC.gy[CC.GV][DC]) || void 0 === oC ? void 0 : oC.hasPriorityNametag)) && void 0 !== lC && lC
+         return null !== (fs = ss.qm !== Qs && (null === (Ts = ss.pM[ss.qm][Qs]) || void 0 === Ts ? void 0 : Ts.hasPriorityNametag)) && void 0 !== fs && fs
```

#### 2921. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25422` → after: `L25499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25499) · [Before (L25422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25422)

```diff
-         if (aC === PC && !BC.e.getTexture(PC, sC.e.ICON).notFound) {
+         if (ws === Ds && !Ls.d.getTexture(Ds, ds.i.ICON).notFound) {
```

#### 2922. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25427` → after: `L25504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25504) · [Before (L25427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25427)

```diff
-             !AC || null !== (KC = (0, rC.d)().client) && void 0 !== KC && KC.isReplayMode() || (DC = setTimeout((() => {
+             !Ks || null !== (ls = (0, As.e)().client) && void 0 !== ls && ls.isReplayMode() || (Qs = setTimeout((() => {
```

#### 2923. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25440` → after: `L25517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25517) · [Before (L25440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25440)

```diff
-         return hD(DC) && lC > LC.g && (oC = LC.g), (0, MC.g)(oC) * (0, QC.b)(CC.wc.engine.getRenderWidth())
+         return OQ(Qs) && fs > Fs.i && (Ts = Fs.i), (0, ps.c)(Ts) * (0, Os.b)(ss.jH.engine.getRenderWidth())
```

#### 2924. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25446-L25455` → after: `L25523-L25532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25523-L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25523-L25532) · [Before (L25446-L25455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25446-L25455)

```diff
-         const oC = CC.iZ.ooC(DC.UH),
-           PC = hD(DC.UH),
-           bC = (0, xC.K)(DC._planeMesh, CC.vx.canSeeNametagsThroughWalls, null === oC || void 0 === oC ? void 0 : oC.crouching, PC),
-           cC = CC.iZ.v_(DC.planeEId).q_,
-           hC = CC.camera.F_(),
-           kC = aC().rL(cC, hC),
-           QC = CC.iZ.YlC(DC.planeEId).offset,
-           rC = lC ? (0, LC.w)(CC, DC.UH, DC.planeEId, bC) : 1;
-         if (PC && bC && kC > LC.g) {
-           const CC = aC().subtract(eC, cC, hC);
+         const Ts = ss.YC.GTs(Qs.tV),
+           Ds = OQ(Qs.tV),
+           Us = (0, cs.C)(Qs._planeMesh, ss.aG.canSeeNametagsThroughWalls, null === Ts || void 0 === Ts ? void 0 : Ts.crouching, Ds),
+           Hs = ss.YC.E_(Qs.planeEId).K4,
+           as = ss.camera.O4(),
+           Bs = ws().NF(Hs, as),
+           Os = ss.YC.MTs(Qs.planeEId).offset,
+           As = fs ? (0, Fs.C)(ss, Qs.tV, Qs.planeEId, Us) : 1;
+         if (Ds && Us && Bs > Fs.i) {
+           const ss = ws().subtract(qs, Hs, as);
```

#### 2925. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25457-L25458` → after: `L25534-L25535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25534-L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25534-L25535) · [Before (L25457-L25458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25457-L25458)

```diff
-           const DC = aC().scale(CC, CC, LC.g),
-             lC = aC().add(qC, hC, DC);
+           const Qs = ws().scale(ss, ss, Fs.i),
+             fs = ws().add(ms, as, Qs);
```

#### 2926. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25461-L25462` → after: `L25538-L25539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25538-L25539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25538-L25539) · [Before (L25461-L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25461-L25462)

```diff
-         lC && (0, LC.m)(CC, DC.planeEId);
-         const yC = (0, LC.q)(kC, PC, bC) * rC,
+         fs && (0, Fs.p)(ss, Qs.planeEId);
+         const Ms = (0, Fs.w)(Bs, Ds, Us) * As,
```

#### 2927. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25464` → after: `L25541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25541) · [Before (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25464)

```diff
-         if (DC._layoutHeight = iC, CC.wc.Jr && DC._planeMesh.isEnabled() && DC._planeMesh.isVisible) {
+         if (Qs._layoutHeight = ys, ss.jH.rA && Qs._planeMesh.isEnabled() && Qs._planeMesh.isVisible) {
```

#### 2928. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25466` → after: `L25543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25543) · [Before (L25466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25466)

```diff
-           const lC = (0, AC.g)(CC, DC.UH),
+           const fs = (0, Ks.f)(ss, Qs.tV),
```

#### 2929. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25470-L25471` → after: `L25547-L25548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25547-L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25547-L25548) · [Before (L25470-L25471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25470-L25471)

```diff
-           const LC = ZC.d.clamp(oC / aC, 0, 1),
-             bC = ZC.d.lerp(null !== (RC = PC) && void 0 !== RC ? RC : LD, vD, LC);
+           const Fs = ts.b.clamp(Ts / ws, 0, 1),
+             Us = ts.b.lerp(null !== (ns = Ds) && void 0 !== ns ? ns : UQ, HQ, Fs);
```

#### 2930. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25473-L25474` → after: `L25550-L25551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25550-L25551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25550-L25551) · [Before (L25473-L25474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25473-L25474)

```diff
-           const cC = (0, vC.applyHeldLightTint)(CC, DC.UH, lC, FC);
-           FC[0] = Math.max(cC[0], PC), FC[1] = Math.max(cC[1], PC), FC[2] = Math.max(cC[2], PC), FC[3] = Math.max(cC[3], PC), (0, KC.k)(DC._lightState, FC)
+           const Hs = (0, vs.applyHeldLightTint)(ss, Qs.tV, fs, Vs);
+           Vs[0] = Math.max(Hs[0], Ds), Vs[1] = Math.max(Hs[1], Ds), Vs[2] = Math.max(Hs[2], Ds), Vs[3] = Math.max(Hs[3], Ds), (0, ls.g)(Qs._lightState, Vs)
```

#### 2931. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25488` → after: `L25565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25565) · [Before (L25488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25488)

```diff
-           ka: null,
+           Aw: null,
```

#### 2932. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25520-L25521` → after: `L25597-L25598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25597-L25598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25597-L25598) · [Before (L25520-L25521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25520-L25521)

```diff
-         bZ: function(DC, lC) {
-           lC.effects = {}, gC.add(lC), lC._lightId = `nt_${DC}`, lC._visibilityCombinator = new RC.e((DC => {
+         zC: function(Qs, fs) {
+           fs.effects = {}, Ps.add(fs), fs._lightId = `nt_${Qs}`, fs._visibilityCombinator = new ns.b((Qs => {
```

#### 2933. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25523-L25525` → after: `L25600-L25602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25600-L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25600-L25602) · [Before (L25523-L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25523-L25525)

```diff
-             const oC = CC.iZ.woC(lC.UH);
-             oC ? oC.meshEnabledCombinator.forceUpdate() : (0, TC.n)(CC, lC.planeEId, DC)
-           })), lC.entityMeshScalingSub = bC.h.subscribe(`otherEntitySettingsClientifiedEId|${DC}|meshScaling`, (CC => {
+             const Ts = ss.YC.gTs(fs.tV);
+             Ts ? Ts.meshEnabledCombinator.forceUpdate() : (0, us.r)(ss, fs.planeEId, Qs)
+           })), fs.entityMeshScalingSub = Us.k.subscribe(`otherEntitySettingsClientifiedEId|${Qs}|meshScaling`, (ss => {
```

#### 2934. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25527` → after: `L25604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25604) · [Before (L25527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25527)

```diff
-           })), lC.nameTagInfoSub = bC.h.subscribe(`otherEntitySettingsClientifiedEId|${DC}|nameTagInfo`, (CC => {
+           })), fs.nameTagInfoSub = Us.k.subscribe(`otherEntitySettingsClientifiedEId|${Qs}|nameTagInfo`, (ss => {
```

#### 2935. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25529` → after: `L25606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25606) · [Before (L25529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25529)

```diff
-           })), lC.priorityNametagSub = bC.h.subscribe(`otherEntitySettingsClientifiedEId|${DC}|hasPriorityNametag`, (CC => {
+           })), fs.priorityNametagSub = Us.k.subscribe(`otherEntitySettingsClientifiedEId|${Qs}|hasPriorityNametag`, (ss => {
```

#### 2936. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25531` → after: `L25608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25608) · [Before (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25531)

```diff
-           })), lC.rankUpdateSub = bC.h.subscribe(`otherEntitySettingsClientifiedEId|${DC}|ranks`, (CC => {
+           })), fs.rankUpdateSub = Us.k.subscribe(`otherEntitySettingsClientifiedEId|${Qs}|ranks`, (ss => {
```

#### 2937. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25533` → after: `L25610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25610) · [Before (L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25533)

```diff
-           })), lC.hideNameSub = bC.h.subscribe(`otherEntitySettingsClientifiedEId|${DC}|hideNameSeed`, (CC => {
+           })), fs.hideNameSub = Us.k.subscribe(`otherEntitySettingsClientifiedEId|${Qs}|hideNameSeed`, (ss => {
```

#### 2938. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25535` → after: `L25612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25612) · [Before (L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25535)

```diff
-           })), lC.nameChangedSub = bC.h.subscribe(`entityNameChanged|${DC}`, (() => {
+           })), fs.nameChangedSub = Us.k.subscribe(`entityNameChanged|${Qs}`, (() => {
```

#### 2939. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25537` → after: `L25614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25614) · [Before (L25537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25537)

```diff
-           })), lC.nameColourSub = bC.h.subscribe(`otherEntitySettingsClientifiedEId|${DC}|nameColour`, (CC => {
+           })), fs.nameColourSub = Us.k.subscribe(`otherEntitySettingsClientifiedEId|${Qs}|nameColour`, (ss => {
```

#### 2940. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25539` → after: `L25616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25616) · [Before (L25539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25539)

```diff
-           })), lC.effectInfoSub = bC.h.subscribe("EffectUpdate", (CC => {
+           })), fs.effectInfoSub = Us.k.subscribe("EffectUpdate", (ss => {
```

#### 2941. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25541-L25542` → after: `L25618-L25619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25618-L25619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25618-L25619) · [Before (L25541-L25542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25541-L25542)

```diff
-             (null === (oC = CC.showInNametag) || void 0 === oC || oC) && (0, iC.c)(CC.CC) === DC && kD(lC, CC)
-           })), lC.removeEffectSub = bC.h.subscribe("RemoveEffect", (CC => {
+             (null === (Ts = ss.showInNametag) || void 0 === Ts || Ts) && (0, ys.c)(ss.ss) === Qs && AQ(fs, ss)
+           })), fs.removeEffectSub = Us.k.subscribe("RemoveEffect", (ss => {
```

#### 2942. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25544-L25545` → after: `L25621-L25622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25621-L25622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25621-L25622) · [Before (L25544-L25545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25544-L25545)

```diff
-             (0, iC.c)(CC.CC) === DC && (clearTimeout(null === (oC = lC.effects[CC.name]) || void 0 === oC ? void 0 : oC.timeout), delete lC.effects[CC.name], AD(lC))
-           })), lC.leaveGameSub = bC.h.subscribe("leaveGame", (() => {
+             (0, ys.c)(ss.ss) === Qs && (clearTimeout(null === (Ts = fs.effects[ss.name]) || void 0 === Ts ? void 0 : Ts.timeout), delete fs.effects[ss.name], FQ(fs))
+           })), fs.leaveGameSub = Us.k.subscribe("leaveGame", (() => {
```

#### 2943. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25548` → after: `L25625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25625) · [Before (L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25548)

```diff
-           })), lC.lifeformHurtSub = bC.h.subscribe("lifeformHurt", (CC => {
+           })), fs.lifeformHurtSub = Us.k.subscribe("lifeformHurt", (ss => {
```

#### 2944. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25551` → after: `L25628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25628) · [Before (L25551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25551)

```diff
-               ka: aC
+               Aw: ws
```

#### 2945. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25555-L25556` → after: `L25632-L25633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25632-L25633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25632-L25633) · [Before (L25555-L25556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25555-L25556)

```diff
-             }), 2e3), lC.ka = aC, AD(lC))
-           })), lC.lifeformHealthChangedSub = bC.h.subscribe("lifeformHealthChanged", (oC => {
+             }), 2e3), fs.Aw = ws, FQ(fs))
+           })), fs.lifeformHealthChangedSub = Us.k.subscribe("lifeformHealthChanged", (Ts => {
```

#### 2946. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25559-L25560` → after: `L25636-L25637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25636-L25637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25636-L25637) · [Before (L25559-L25560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25559-L25560)

```diff
-               BC: PC,
-               sC: AC
+               ds: Ds,
+               rs: Ks
```

#### 2947. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25565-L25566` → after: `L25642-L25643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25642-L25643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25642-L25643) · [Before (L25565-L25566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25565-L25566)

```diff
-             }), 2e3)), lC.ka = AC, CC.bloxd.client.gameRecorder.recordLifeformHealth(aC, PC, AC), AD(lC)
-           })), lC.hideNametagSub = bC.h.subscribe("appManagerUpdated|areNametagsHidden", (CC => {
+             }), 2e3)), fs.Aw = Ks, ss.bloxd.client.gameRecorder.recordLifeformHealth(ws, Ds, Ks), FQ(fs)
+           })), fs.hideNametagSub = Us.k.subscribe("appManagerUpdated|areNametagsHidden", (ss => {
```

#### 2948. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25569` → after: `L25646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25646) · [Before (L25569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25569)

```diff
-           lC.unsubscribeKeyPromptChanges = (0, cC.o)((() => {
+           fs.unsubscribeKeyPromptChanges = (0, Hs.s)((() => {
```

#### 2949. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25571-L25574` → after: `L25648-L25651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25648-L25651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25648-L25651) · [Before (L25571-L25574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25571-L25574)

```diff
-             (null !== (CC = lC.nameTagInfo) && void 0 !== CC && null !== (DC = CC.content) && void 0 !== DC && DC.some(hC.ub) || null !== (oC = lC.nameTagInfo) && void 0 !== oC && null !== (aC = oC.subtitle) && void 0 !== aC && aC.some(hC.ub)) && AD(lC)
-           })), lC._visibilityCombinator.setBooleanType("nametagEnabled", !UC.e.get("areNametagsHidden"));
-           const oC = (0, dC.b)(CC);
-           lC.ka = oC.getHealthFrac(DC);
+             (null !== (ss = fs.nameTagInfo) && void 0 !== ss && null !== (Qs = ss.content) && void 0 !== Qs && Qs.some(as.Nb) || null !== (Ts = fs.nameTagInfo) && void 0 !== Ts && null !== (ws = Ts.subtitle) && void 0 !== ws && ws.some(as.Nb)) && FQ(fs)
+           })), fs._visibilityCombinator.setBooleanType("nametagEnabled", !rs.d.get("areNametagsHidden"));
+           const Ts = (0, Is.d)(ss);
+           fs.Aw = Ts.getHealthFrac(Qs);
```

#### 2950. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25584` → after: `L25661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25661) · [Before (L25584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25584)

```diff
-           CC.GV in CC.gy && DC in CC.gy[CC.GV] && ("nameTagInfo" in CC.gy[CC.GV][DC] && (lC.nameTagInfo = CC.gy[CC.GV][DC].nameTagInfo), "nameColour" in CC.gy[CC.GV][DC] && (lC.nameColour = CC.gy[CC.GV][DC].nameColour)), AD(lC)
+           ss.qm in ss.pM && Qs in ss.pM[ss.qm] && ("nameTagInfo" in ss.pM[ss.qm][Qs] && (fs.nameTagInfo = ss.pM[ss.qm][Qs].nameTagInfo), "nameColour" in ss.pM[ss.qm][Qs] && (fs.nameColour = ss.pM[ss.qm][Qs].nameColour)), FQ(fs)
```

#### 2951. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25589` → after: `L25666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25666) · [Before (L25589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25589)

```diff
-             const CC = KD(lC.UH);
+             const ss = vQ(fs.tV);
```

#### 2952. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25595` → after: `L25672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25672) · [Before (L25595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25595)

```diff
-             hD(lC.UH) && mC(lC) && AD(lC)
+             OQ(fs.tV) && Ws(fs) && FQ(fs)
```

#### 2953. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25598` → after: `L25675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25675) · [Before (L25598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25598)

```diff
-         xZ: function(CC, DC) {
+         gC: function(ss, Qs) {
```

#### 2954. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25601` → after: `L25678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25678) · [Before (L25601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25601)

```diff
-         VJ: function(CC, DC) {
+         Bx: function(ss, Qs) {
```

#### 2955. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25603` → after: `L25680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25680) · [Before (L25603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25603)

```diff
-           NC(DC), gC.delete(DC), GC.delete(DC.UH), bC.h.unsubscribe(DC.entityMeshScalingSub), bC.h.unsubscribe(DC.nameTagInfoSub), bC.h.unsubscribe(DC.priorityNametagSub), bC.h.unsubscribe(DC.rankUpdateSub), bC.h.unsubscribe(DC.hideNameSub), bC.h.unsubscribe(DC.nameChangedSub), b … [truncated]
+           sQ(Qs), Ps.delete(Qs), Rs.delete(Qs.tV), Us.k.unsubscribe(Qs.entityMeshScalingSub), Us.k.unsubscribe(Qs.nameTagInfoSub), Us.k.unsubscribe(Qs.priorityNametagSub), Us.k.unsubscribe(Qs.rankUpdateSub), Us.k.unsubscribe(Qs.hideNameSub), Us.k.unsubscribe(Qs.nameChangedSub), U … [truncated]
```

#### 2956. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25614` → after: `L25691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25691) · [Before (L25614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25614)

```diff
-   40999: (CC, DC, lC) => {
+   40963: (ss, Qs, fs) => {
```

#### 2957. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25618-L25621` → after: `L25695-L25698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25695-L25698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25695-L25698) · [Before (L25618-L25621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25618-L25621)

```diff
-     var oC = lC(39998),
-       aC = lC(39608),
-       PC = lC(39431),
-       AC = lC(393),
+     var Ts = fs(39909),
+       ws = fs(39532),
+       Ds = fs(39326),
+       Ks = fs(363),
```

#### 2958. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25623-L25625` → after: `L25700-L25702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25700-L25702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25700-L25702) · [Before (L25623-L25625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25623-L25625)

```diff
-       LC = lC(39707),
-       vC = lC(39303);
-     const bC = lC(41007).c,
+       Fs = fs(39640),
+       vs = fs(39203);
+     const Us = fs(40965).d,
```

#### 2959. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25627` → after: `L25704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25704) · [Before (L25627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25627)

```diff
-       hC = .7;
+       as = .7;
```

#### 2960. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25630-L25631` → after: `L25707-L25708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25707-L25708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25707-L25708) · [Before (L25630-L25631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25630-L25631)

```diff
-       const DC = CC.wc.YV(),
-         lC = (0, oC.m)(CC.wc, "phBox", (0, aC.c)({
+       const Qs = ss.jH.Rm(),
+         fs = (0, Ts.k)(ss.jH, "phBox", (0, ws.e)({
```

#### 2961. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25634` → after: `L25711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25711) · [Before (L25634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25634)

```diff
-           depth: hC
+           depth: as
```

#### 2962. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25636` → after: `L25713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25713) · [Before (L25636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25636)

```diff
-       lC.material = (0, vC.e)({
+       fs.material = (0, vs.c)({
```

#### 2963. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25638` → after: `L25715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25715) · [Before (L25638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25638)

```diff
-         mr: DC,
+         qA: Qs,
```

#### 2964. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25646` → after: `L25723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25723) · [Before (L25646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25646)

```diff
-       }).mirror, lC.visibility = .5, lC.fn(!1);
+       }).mirror, fs.visibility = .5, fs.JG(!1);
```

#### 2965. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25656` → after: `L25733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25733) · [Before (L25656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25656)

```diff
-         bZ: function(DC, oC) {
+         zC: function(Qs, Ts) {
```

#### 2966. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25658` → after: `L25735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25735) · [Before (L25658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25658)

```diff
-           oC.instance = lC.createInstance(`mesh overlay ${DC}`), CC.wc.Nr(oC.instance, !1, null), oC.lastFlash = Date.now(), null === (aC = CC.iZ.woC(DC)) || void 0 === aC || aC.meshEnabledCombinator.forceUpdate()
+           Ts.instance = fs.createInstance(`mesh overlay ${Qs}`), ss.jH.EA(Ts.instance, !1, null), Ts.lastFlash = Date.now(), null === (ws = ss.YC.gTs(Qs)) || void 0 === ws || ws.meshEnabledCombinator.forceUpdate()
```

#### 2967. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25660` → after: `L25737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25737) · [Before (L25660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25660)

```diff
-         VJ: function(CC, DC) {
+         Bx: function(ss, Qs) {
```

#### 2968. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25663` → after: `L25740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25740) · [Before (L25663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25663)

```diff
-         xZ: function(DC, lC) {
+         gC: function(Qs, fs) {
```

#### 2969. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25666-L25667` → after: `L25743-L25744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25743-L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25743-L25744) · [Before (L25666-L25667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25666-L25667)

```diff
-             const DC = (0, LC.getCaughtUpMeshRotation)(CC, AC.UH).renderRotation,
-               lC = CC.iZ.v_(AC.UH).q_;
+             const Qs = (0, Fs.getCaughtUpMeshRotation)(ss, Ks.tV).renderRotation,
+               fs = ss.YC.E_(Ks.tV).K4;
```

#### 2970. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25669` → after: `L25746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25746) · [Before (L25669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25669)

```diff
-             if (KC().set(QC, lC[0], lC[1] + bC.playerHitboxHeights.head / 2, lC[2] + .1), KC().vy(QC, QC, lC, DC[2]), KC().pr(QC, QC, lC, DC[0]), KC().Ly(QC, QC, lC, DC[1]), (0, PC.n)(AC.instance, QC[0], QC[1], QC[2]), AC.instance.rotation.set(DC[0], DC[1], DC[2]), oC > AC.lastFl … [truncated]
+             if (ls().set(Os, fs[0], fs[1] + Us.playerHitboxHeights.head / 2, fs[2] + .1), ls().oA(Os, Os, fs, Qs[2]), ls().RA(Os, Os, fs, Qs[0]), ls().PA(Os, Os, fs, Qs[1]), (0, Ds.t)(Ks.instance, Os[0], Os[1], Os[2]), Ks.instance.rotation.set(Qs[0], Qs[1], Qs[2]), Ts > Ks.lastFl … [truncated]
```

#### 2971. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25676` → after: `L25753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25753) · [Before (L25676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25676)

```diff
-   41011: (CC, DC, lC) => {
+   40969: (ss, Qs, fs) => {
```

#### 2972. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25680-L25681` → after: `L25757-L25758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25757-L25758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25757-L25758) · [Before (L25680-L25681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25680-L25681)

```diff
-     var oC = lC(741),
-       aC = lC(39431);
+     var Ts = fs(694),
+       ws = fs(39326);
```

#### 2973. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25692` → after: `L25769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25769) · [Before (L25692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25692)

```diff
-           WC: null,
+           os: null,
```

#### 2974. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25696` → after: `L25773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25773) · [Before (L25696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25696)

```diff
-         bZ: function(CC, DC) {
+         zC: function(ss, Qs) {
```

#### 2975. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25699` → after: `L25776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25776) · [Before (L25699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25699)

```diff
-         VJ: function(CC, DC) {
+         Bx: function(ss, Qs) {
```

#### 2976. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25702` → after: `L25779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25779) · [Before (L25702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25702)

```diff
-         xZ: function(DC, lC) {
+         gC: function(Qs, fs) {
```

#### 2977. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25708` → after: `L25785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25785) · [Before (L25708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25708)

```diff
-             const DC = null === oC.WC ? 0 : bC(CC, CC.iZ.v_(oC.UH).KaC, oC.WC);
+             const Qs = null === Ts.os ? 0 : Us(ss, ss.YC.E_(Ts.tV).tws, Ts.os);
```

#### 2978. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25710` → after: `L25787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25787) · [Before (L25710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25710)

```diff
-               for (let lC = 0; lC < PC; lC++) oC.meshes.push(hC(CC, oC.UH));
+               for (let fs = 0; fs < Ds; fs++) Ts.meshes.push(as(ss, Ts.tV));
```

#### 2979. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25713` → after: `L25790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25790) · [Before (L25713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25713)

```diff
-               aC && kC(CC, oC, lC, AC[lC], oC.WC, KC[lC]), oC._shown[lC] !== aC && (oC._shown[lC] = aC, oC.meshes[lC].fn(aC))
+               ws && Bs(ss, Ts, fs, Ks[fs], Ts.os, ls[fs]), Ts._shown[fs] !== ws && (Ts._shown[fs] = ws, Ts.meshes[fs].JG(ws))
```

#### 2980. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25726` → after: `L25803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25803) · [Before (L25726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25726)

```diff
-       const oC = CC.fh;
+       const Ts = ss.za;
```

#### 2981. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25731` → after: `L25808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25808) · [Before (L25731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25731)

```diff
-         cC(PC, DC, oC, LC, vC) || CC.Zc.pN(LC, lC, vC) || (AC[aC] = LC, KC[aC] = vC, aC++)
+         Hs(Ds, Qs, Ts, Fs, vs) || ss.tH.F_(Fs, fs, vs) || (Ks[ws] = Fs, ls[ws] = vs, ws++)
```

#### 2982. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25742-L25744` → after: `L25819-L25821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25819-L25821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25819-L25821) · [Before (L25742-L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25742-L25744)

```diff
-     function hC(CC, DC) {
-       const lC = CC.wc.LaC.createInstance(`floatingMesh_${DC}_${(0,oC.h)()}`);
-       return CC.wc.Nr(lC), lC.fn(!1), lC
+     function as(ss, Qs) {
+       const fs = ss.jH.Jws.createInstance(`floatingMesh_${Qs}_${(0,Ts.h)()}`);
+       return ss.jH.EA(fs), fs.JG(!1), fs
```

#### 2983. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25748` → after: `L25825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25825) · [Before (L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25748)

```diff
-       const KC = CC.fh,
+       const ls = ss.za,
```

#### 2984. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25753` → after: `L25830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25830) · [Before (L25753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25753)

```diff
-       cC[3 * lC] === LC && cC[3 * lC + 1] === vC && cC[3 * lC + 2] === bC || (cC[3 * lC] = LC, cC[3 * lC + 1] = vC, cC[3 * lC + 2] = bC, (0, aC.n)(DC.meshes[lC], LC, vC, bC))
+       Hs[3 * fs] === Fs && Hs[3 * fs + 1] === vs && Hs[3 * fs + 2] === Us || (Hs[3 * fs] = Fs, Hs[3 * fs + 1] = vs, Hs[3 * fs + 2] = Us, (0, ws.t)(Qs.meshes[fs], Fs, vs, Us))
```

#### 2985. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25756` → after: `L25833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25833) · [Before (L25756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25756)

```diff
-   41014: (CC, DC, lC) => {
+   40977: (ss, Qs, fs) => {
```

#### 2986. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25760-L25763` → after: `L25837-L25840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25837-L25840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25837-L25840) · [Before (L25760-L25763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25760-L25763)

```diff
-     var oC = lC(2238),
-       aC = lC(2536),
-       PC = lC(39690),
-       AC = lC(38804);
+     var Ts = fs(2169),
+       ws = fs(2421),
+       Ds = fs(39624),
+       Ks = fs(38725);
```

#### 2987. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25782-L25783` → after: `L25859-L25860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25859-L25860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25859-L25860) · [Before (L25782-L25783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25782-L25783)

```diff
-         bZ: function(DC, lC) {
-           const AC = [oC.d.subscribe("forcedCameraDirection", (DC => {
+         zC: function(Qs, fs) {
+           const Ks = [Ts.b.subscribe("forcedCameraDirection", (Qs => {
```

#### 2988. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25785-L25786` → after: `L25862-L25863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25862-L25863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25862-L25863) · [Before (L25785-L25786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25785-L25786)

```diff
-               if (CC.vx.forcedCameraDirectionTransitionMs <= 0 || null === DC) {
-                 if (null === DC) CC.camera.j_ = null, CC.camera.S_ = null;
+               if (ss.aG.forcedCameraDirectionTransitionMs <= 0 || null === Qs) {
+                 if (null === Qs) ss.camera.Z5 = null, ss.camera.I5 = null;
```

#### 2989. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25789-L25792` → after: `L25866-L25869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25866-L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25866-L25869) · [Before (L25789-L25792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25789-L25792)

```diff
-                     Dc: lC,
-                     IoC: oC
-                   } = (0, PC.f)(DC);
-                   CC.camera.j_ = oC, CC.camera.S_ = lC
+                     TH: fs,
+                     Tws: Ts
+                   } = (0, Ds.e)(Qs);
+                   ss.camera.Z5 = Ts, ss.camera.I5 = fs
```

#### 2990. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25802-L25804` → after: `L25879-L25881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25879-L25881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25879-L25881) · [Before (L25802-L25804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25802-L25804)

```diff
-                 Dc: aC,
-                 IoC: AC
-               } = (0, PC.f)(DC);
+                 TH: ws,
+                 Tws: Ks
+               } = (0, Ds.e)(Qs);
```

#### 2991. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25810` → after: `L25887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25887) · [Before (L25810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25810)

```diff
-               lC.directionTransitionStart = KC, lC.directionTransitionEnd = KC + CC.vx.forcedCameraDirectionTransitionMs, CC.camera.j_ = oC.pitch, CC.camera.S_ = oC.heading
+               fs.directionTransitionStart = ls, fs.directionTransitionEnd = ls + ss.aG.forcedCameraDirectionTransitionMs, ss.camera.Z5 = Ts.pitch, ss.camera.I5 = Ts.heading
```

#### 2992. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25812` → after: `L25889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25889) · [Before (L25812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25812)

```diff
-           })), oC.d.subscribe("cameraRoll", (DC => {
+           })), Ts.b.subscribe("cameraRoll", (Qs => {
```

#### 2993. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25814-L25815` → after: `L25891-L25892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25891-L25892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25891-L25892) · [Before (L25814-L25815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25814-L25815)

```diff
-               if (CC.vx.cameraRollTransitionMs <= 0) return CC.camera.vc = DC, lC.rollTransitionFrom = null, lC.rollTransitionTo = null, lC.rollTransitionStart = null, void(lC.rollTransitionEnd = null);
-               lC.rollTransitionFrom = CC.camera.vc, lC.rollTransitionTo = DC;
+               if (ss.aG.cameraRollTransitionMs <= 0) return ss.camera.UH = Qs, fs.rollTransitionFrom = null, fs.rollTransitionTo = null, fs.rollTransitionStart = null, void(fs.rollTransitionEnd = null);
+               fs.rollTransitionFrom = ss.camera.UH, fs.rollTransitionTo = Qs;
```

#### 2994. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25817` → after: `L25894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25894) · [Before (L25817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25817)

```diff
-               lC.rollTransitionStart = oC, lC.rollTransitionEnd = oC + CC.vx.cameraRollTransitionMs
+               fs.rollTransitionStart = Ts, fs.rollTransitionEnd = Ts + ss.aG.cameraRollTransitionMs
```

#### 2995. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25819` → after: `L25896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25896) · [Before (L25819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25819)

```diff
-           })), oC.d.subscribe("forcedCameraDirectionTransitionMs", (CC => {
+           })), Ts.b.subscribe("forcedCameraDirectionTransitionMs", (ss => {
```

#### 2996. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25826` → after: `L25903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25903) · [Before (L25826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25826)

```diff
-           })), oC.d.subscribe("cameraRollTransitionMs", (CC => {
+           })), Ts.b.subscribe("cameraRollTransitionMs", (ss => {
```

#### 2997. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25833` → after: `L25910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25910) · [Before (L25833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25833)

```diff
-           })), oC.d.subscribe("cameraRotationOffset", (CC => {
+           })), Ts.b.subscribe("cameraRotationOffset", (ss => {
```

#### 2998. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25835` → after: `L25912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25912) · [Before (L25835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25835)

```diff
-           })), oC.d.subscribe("cameraPositionOffset", (CC => {
+           })), Ts.b.subscribe("cameraPositionOffset", (ss => {
```

#### 2999. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25840` → after: `L25917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25917) · [Before (L25840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25840)

```diff
-             hC(DC, CC.camera.cameraRotationOffset, KC)
+             as(Qs, ss.camera.cameraRotationOffset, ls)
```

#### 3000. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25844` → after: `L25921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25921) · [Before (L25844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25844)

```diff
-             hC(DC, CC.camera.cameraPositionOffset, LC)
+             as(Qs, ss.camera.cameraPositionOffset, Fs)
```

#### 3001. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25848-L25849` → after: `L25925-L25926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25925-L25926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25925-L25926) · [Before (L25848-L25849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25848-L25849)

```diff
-           }, vC(CC.vx.cameraRotationOffset), bC(CC.vx.cameraPositionOffset), (0, aC.onGameReset)((() => {
-             CC.camera.j_ = null, CC.camera.S_ = null, CC.camera.vc = 0, vC(KC), bC(LC), lC.directionTransitionFrom = null, lC.directionTransitionTo = null, lC.directionTransitionStart = null, lC.directionTransitionEnd = null, lC.rollTransitionFrom = null, lC.rollTransitionTo = nu … [truncated]
+           }, vs(ss.aG.cameraRotationOffset), Us(ss.aG.cameraPositionOffset), (0, ws.onGameReset)((() => {
+             ss.camera.Z5 = null, ss.camera.I5 = null, ss.camera.UH = 0, vs(ls), Us(Fs), fs.directionTransitionFrom = null, fs.directionTransitionTo = null, fs.directionTransitionStart = null, fs.directionTransitionEnd = null, fs.rollTransitionFrom = null, fs.rollTransitionTo = nu … [truncated]
```

#### 3002. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25852` → after: `L25929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25929) · [Before (L25852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25852)

```diff
-         VJ: function(CC, DC) {
+         Bx: function(ss, Qs) {
```

#### 3003. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25855` → after: `L25932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25932) · [Before (L25855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25855)

```diff
-         xZ: function(DC, lC) {
+         gC: function(Qs, fs) {
```

#### 3004. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25863-L25864` → after: `L25940-L25941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25940-L25941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25940-L25941) · [Before (L25863-L25864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25863-L25864)

```diff
-               KC = (0, AC.n)(PC);
-             PC >= 1 ? (CC.camera.j_ = lC.pitch, CC.camera.S_ = bC(lC.heading), oC.directionTransitionFrom = null, oC.directionTransitionTo = null, oC.directionTransitionStart = null, oC.directionTransitionEnd = null) : (CC.camera.j_ = DC.pitch + (lC.pitch - DC.pitch) * KC, CC.cam … [truncated]
+               ls = (0, Ks.q)(Ds);
+             Ds >= 1 ? (ss.camera.Z5 = fs.pitch, ss.camera.I5 = Us(fs.heading), Ts.directionTransitionFrom = null, Ts.directionTransitionTo = null, Ts.directionTransitionStart = null, Ts.directionTransitionEnd = null) : (ss.camera.Z5 = Qs.pitch + (fs.pitch - Qs.pitch) * ls, ss.cam … [truncated]
```

#### 3005. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25868-L25869` → after: `L25945-L25946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25945-L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25945-L25946) · [Before (L25868-L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25868-L25869)

```diff
-               lC = (0, AC.n)(DC);
-             DC >= 1 ? (CC.camera.vc = oC.rollTransitionTo, oC.rollTransitionFrom = null, oC.rollTransitionTo = null, oC.rollTransitionStart = null, oC.rollTransitionEnd = null) : CC.camera.vc = oC.rollTransitionFrom + (oC.rollTransitionTo - oC.rollTransitionFrom) * lC
+               fs = (0, Ks.q)(Qs);
+             Qs >= 1 ? (ss.camera.UH = Ts.rollTransitionTo, Ts.rollTransitionFrom = null, Ts.rollTransitionTo = null, Ts.rollTransitionStart = null, Ts.rollTransitionEnd = null) : ss.camera.UH = Ts.rollTransitionFrom + (Ts.rollTransitionTo - Ts.rollTransitionFrom) * fs
```

#### 3006. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25884` → after: `L25961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25961) · [Before (L25884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25884)

```diff
-       return aC > Math.PI ? aC -= lC : aC < -Math.PI && (aC += lC), CC + aC
+       return ws > Math.PI ? ws -= fs : ws < -Math.PI && (ws += fs), ss + ws
```

#### 3007. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25887` → after: `L25964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25964) · [Before (L25887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25887)

```diff
-     function hC(CC, DC, lC) {
+     function as(ss, Qs, fs) {
```

#### 3008. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25891` → after: `L25968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25968) · [Before (L25891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25891)

```diff
-       }(CC) ? CC : lC;
+       }(ss) ? ss : fs;
```

#### 3009. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25895` → after: `L25972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25972) · [Before (L25895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25895)

```diff
-   40903: (CC, DC, lC) => {
+   40852: (ss, Qs, fs) => {
```

#### 3010. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25901-L25902` → after: `L25978-L25979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25978-L25979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25978-L25979) · [Before (L25901-L25902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25901-L25902)

```diff
-     var oC = lC(39131),
-       aC = lC(40162);
+     var Ts = fs(39038),
+       ws = fs(40086);
```

#### 3011. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25905` → after: `L25982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25982) · [Before (L25905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25905)

```diff
-         this.iH = null, this.vaC = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.UH = void 0
+         this.lV = null, this.rws = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.tV = void 0
```

#### 3012. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25914-L25915` → after: `L25991-L25992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25991-L25992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25991-L25992) · [Before (L25914-L25915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25914-L25915)

```diff
-         xZ: function(DC, lC) {
-           for (const aC of lC) aC.vaC.baC && ((0, oC.pausesOutOfView)(CC, aC.UH, aC.iH) ? aC._posePaused = !0 : LC(CC, aC))
+         gC: function(Qs, fs) {
+           for (const ws of fs) ws.rws.uws && ((0, Ts.pausesOutOfView)(ss, ws.tV, ws.lV) ? ws._posePaused = !0 : Fs(ss, ws))
```

#### 3013. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25921` → after: `L25998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L25998) · [Before (L25921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25921)

```diff
-       const lC = CC.iZ.soC(DC);
+       const fs = ss.YC.PTs(Qs);
```

#### 3014. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25927` → after: `L26004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26004) · [Before (L25927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25927)

```diff
-       const lC = DC.UH;
+       const fs = Qs.tV;
```

#### 3015. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25931` → after: `L26008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26008) · [Before (L25931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25931)

```diff
-       } = CC.iZ.getState(lC, "updateWalkingState");
+       } = ss.YC.getState(fs, "updateWalkingState");
```

#### 3016. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25934` → after: `L26011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26011) · [Before (L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25934)

```diff
-       const PC = CC.iZ.getState(lC, "animator");
+       const Ds = ss.YC.getState(fs, "animator");
```

#### 3017. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25938` → after: `L26015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26015) · [Before (L25938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25938)

```diff
-   41023: (CC, DC, lC) => {
+   40980: (ss, Qs, fs) => {
```

#### 3018. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25942-L25946` → after: `L26019-L26023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26019-L26023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26019-L26023) · [Before (L25942-L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25942-L25946)

```diff
-     var oC = lC(38541),
-       aC = lC(29),
-       PC = lC(40229),
-       AC = lC(39235),
-       KC = lC(40192);
+     var Ts = fs(38494),
+       ws = fs(28),
+       Ds = fs(40180),
+       Ks = fs(39139),
+       ls = fs(40121);
```

#### 3019. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25962` → after: `L26039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26039) · [Before (L25962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25962)

```diff
-         bZ: function(DC, lC) {
+         zC: function(Qs, fs) {
```

#### 3020. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25964-L25966` → after: `L26041-L26043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26041-L26043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26041-L26043) · [Before (L25964-L25966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25964-L25966)

```diff
-           lC.isAlive = (0, KC.d)("_isAlive", null === (vC = CC.gy[CC.GV]) || void 0 === vC || null === (bC = vC[lC.UH]) || void 0 === bC ? void 0 : bC._isAlive), lC._isAliveSub = aC.h.subscribe(`otherEntitySettingsClientifiedEId|${lC.UH}|_isAlive`, (CC => {
-             lC.isAlive = (0, KC.d)("_isAlive", CC), (0, PC.updateLocalPlayerHeldItem)()
-           })), lC.addedTime = Date.now(), lC._hasPriorityNametagSub = aC.h.subscribe(`otherEntitySettingsClientifiedEId|${lC.UH}|hasPriorityNametag`, (CC => {
+           fs.isAlive = (0, ls.b)("_isAlive", null === (vs = ss.pM[ss.qm]) || void 0 === vs || null === (Us = vs[fs.tV]) || void 0 === Us ? void 0 : Us._isAlive), fs._isAliveSub = ws.k.subscribe(`otherEntitySettingsClientifiedEId|${fs.tV}|_isAlive`, (ss => {
+             fs.isAlive = (0, ls.b)("_isAlive", ss), (0, Ds.updateLocalPlayerHeldItem)()
+           })), fs.addedTime = Date.now(), fs._hasPriorityNametagSub = ws.k.subscribe(`otherEntitySettingsClientifiedEId|${fs.tV}|hasPriorityNametag`, (ss => {
```

#### 3021. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25970` → after: `L26047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26047) · [Before (L25970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25970)

```diff
-             iZ: cC
+             YC: Hs
```

#### 3022. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25972` → after: `L26049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26049) · [Before (L25972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25972)

```diff
-           lC.meshEnabledCombinator = new oC.e(((oC, PC) => {
+           fs.meshEnabledCombinator = new Ts.b(((Ts, Ds) => {
```

#### 3023. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25974` → after: `L26051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26051) · [Before (L25974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25974)

```diff
-             (0, AC.n)(CC, DC, oC);
+             (0, Ks.r)(ss, Qs, Ts);
```

#### 3024. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25976-L25977` → after: `L26053-L26054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26053-L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26053-L26054) · [Before (L25976-L25977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25976-L25977)

```diff
-               bC = cC.SoC(DC),
-               hC = null === bC || void 0 === bC ? void 0 : bC.planeEId,
+               Us = Hs.XTs(Qs),
+               as = null === Us || void 0 === Us ? void 0 : Us.planeEId,
```

#### 3025. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25979` → after: `L26056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26056) · [Before (L25979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25979)

```diff
-             if (hC) {
+             if (as) {
```

#### 3026. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25982` → after: `L26059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26059) · [Before (L25982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25982)

```diff
-               if (null !== (QC = null === (rC = CC.gy[CC.GV][lC.UH]) || void 0 === rC ? void 0 : rC.hasPriorityNametag) && void 0 !== QC && QC)
+               if (null !== (Os = null === (As = ss.pM[ss.qm][fs.tV]) || void 0 === As ? void 0 : As.hasPriorityNametag) && void 0 !== Os && Os)
```

#### 3027. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25985` → after: `L26062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26062) · [Before (L25985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25985)

```diff
-               (kC || lC.drawnHidden) && (DC = !1), (0, AC.n)(CC, hC, DC)
+               (Bs || fs.drawnHidden) && (Qs = !1), (0, Ks.r)(ss, as, Qs)
```

#### 3028. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25989-L25991` → after: `L26066-L26068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26066-L26068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26066-L26068) · [Before (L25989-L25991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25989-L25991)

```diff
-             yC && (yC.forceSetEnabled = !!vC && null, yC.instance.fn(null !== (iC = yC.forceSetEnabled) && void 0 !== iC ? iC : yC.isEnabled));
-             lC.UH !== CC.GV && (oC ? cC.xlC(DC, "collideTerrain") || cC.IH(DC, "collideTerrain") : cC.xlC(DC, "collideTerrain") && cC.WH(DC, "collideTerrain")), DC === CC.GV && aC.h.zb("clientPlayerModelVisible", vC)
-           })), cC.getState(DC, cC.names.Bc).enabledCombinator = new oC.e
+             Ms && (Ms.forceSetEnabled = !!vs && null, Ms.instance.JG(null !== (ys = Ms.forceSetEnabled) && void 0 !== ys ? ys : Ms.isEnabled));
+             fs.tV !== ss.qm && (Ts ? Hs.qfs(Qs, "collideTerrain") || Hs.JV(Qs, "collideTerrain") : Hs.qfs(Qs, "collideTerrain") && Hs.rV(Qs, "collideTerrain")), Qs === ss.qm && ws.k.oU("clientPlayerModelVisible", vs)
+           })), Hs.getState(Qs, Hs.names.ZH).enabledCombinator = new Ts.b
```

#### 3029. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25993-L25994` → after: `L26070-L26071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26070-L26071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26070-L26071) · [Before (L25993-L25994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25993-L25994)

```diff
-         VJ: function(CC, DC) {
-           aC.h.unsubscribe(DC._isAliveSub), aC.h.unsubscribe(DC._hasPriorityNametagSub)
+         Bx: function(ss, Qs) {
+           ws.k.unsubscribe(Qs._isAliveSub), ws.k.unsubscribe(Qs._hasPriorityNametagSub)
```

#### 3030. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25999` → after: `L26076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26076) · [Before (L25999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L25999)

```diff
-   41025: (CC, DC, lC) => {
+   40989: (ss, Qs, fs) => {
```

#### 3031. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26003-L26004` → after: `L26080-L26081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26080-L26081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26080-L26081) · [Before (L26003-L26004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26003-L26004)

```diff
-     var oC = lC(39909),
-       aC = lC(40124);
+     var Ts = fs(39813),
+       ws = fs(40057);
```

#### 3032. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26019` → after: `L26096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26096) · [Before (L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26019)

```diff
-         xZ: function(DC, lC) {
+         gC: function(Qs, fs) {
```

#### 3033. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26022` → after: `L26099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26099) · [Before (L26022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26022)

```diff
-             const DC = CC.iZ.YlC(PC.UH);
+             const Qs = ss.YC.MTs(Ds.tV);
```

#### 3034. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26024-L26025` → after: `L26101-L26102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26101-L26102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26101-L26102) · [Before (L26024-L26025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26024-L26025)

```diff
-             const lC = (0, oC.g)(PC.startedAtMs, PC.endsAtMs, aC);
-             DC.mesh.xc.set(lC, lC, lC), DC.offset[1] = PC.centreOffsetY + PC.halfHeight * (lC - oC.o)
+             const fs = (0, Ts.h)(Ds.startedAtMs, Ds.endsAtMs, ws);
+             Qs.mesh.cH.set(fs, fs, fs), Qs.offset[1] = Ds.centreOffsetY + Ds.halfHeight * (fs - Ts.m)
```

#### 3035. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26031` → after: `L26108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26108) · [Before (L26031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26031)

```diff
-   41033: (CC, DC, lC) => {
+   40996: (ss, Qs, fs) => {
```

#### 3036. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26036-L26037` → after: `L26113-L26114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26113-L26114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26113-L26114) · [Before (L26036-L26037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26036-L26037)

```diff
-     var oC = lC(226),
-       aC = lC(393),
+     var Ts = fs(192),
+       ws = fs(363),
```

#### 3037. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26039-L26041` → after: `L26116-L26118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26116-L26118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26116-L26118) · [Before (L26039-L26041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26039-L26041)

```diff
-       AC = lC(38541),
-       KC = lC(2551),
-       LC = lC(39124);
+       Ks = fs(38494),
+       ls = fs(2438),
+       Fs = fs(39032);
```

#### 3038. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26045` → after: `L26122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26122) · [Before (L26045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26045)

```diff
-       hC = oC.c.kc,
+       as = Ts.i.BH,
```

#### 3039. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26061` → after: `L26138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26138) · [Before (L26061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26061)

```diff
-       let xC = new Float64Array(2 * oC.c.maxNumVisibleEntitiesOfSingleType);
+       let cs = new Float64Array(2 * Ts.i.maxNumVisibleEntitiesOfSingleType);
```

#### 3040. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26068` → after: `L26145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26145) · [Before (L26068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26068)

```diff
-         const oC = `${CC}|${DC}|${lC}`,
+         const Ts = `${ss}|${Qs}|${fs}`,
```

#### 3041. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26086` → after: `L26163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26163) · [Before (L26086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26086)

```diff
-           KL: null,
+           HF: null,
```

#### 3042. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26096-L26099` → after: `L26173-L26176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26173-L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26173-L26176) · [Before (L26096-L26099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26096-L26099)

```diff
-         bZ: function(lC, oC) {
-           if (!oC.addMeshComponent || !oC.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${oC.addMeshComponent} ${oC.removeMeshComponent}`);
-           if (oC._lastPos = PC().create(), PC().copy(oC._lastPos, CC.iZ.ZE(lC)), null !== oC.movingHideDist && aC.add(oC), 0 === DC.size && (PC().set(wC, 1 / 0, 1 / 0, 1 / 0), PC().copy(nC, wC)), TC(oC), UC(oC, oC._competesForCap), oC.immediatelyUpdate) {
-             sC(oC, CC.iZ.ZE(CC.GV))
+         zC: function(fs, Ts) {
+           if (!Ts.addMeshComponent || !Ts.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${Ts.addMeshComponent} ${Ts.removeMeshComponent}`);
+           if (Ts._lastPos = Ds().create(), Ds().copy(Ts._lastPos, ss.YC.oN(fs)), null !== Ts.movingHideDist && ws.add(Ts), 0 === Qs.size && (Ds().set(Cs, 1 / 0, 1 / 0, 1 / 0), Ds().copy(Gs, Cs)), us(Ts), rs(Ts, Ts._competesForCap), Ts.immediatelyUpdate) {
+             ds(Ts, ss.YC.oN(ss.qm))
```

#### 3043. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26102` → after: `L26179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26179) · [Before (L26102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26102)

```diff
-         VJ: function(CC, DC) {
+         Bx: function(ss, Qs) {
```

#### 3044. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26106` → after: `L26183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26183) · [Before (L26106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26106)

```diff
-           const LC = CC.camera.ZE(),
+           const Fs = ss.camera.oN(),
```

#### 3045. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26119` → after: `L26196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26196) · [Before (L26119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26119)

```diff
-                 if (aC.size < oC.c.maxNumVisibleEntitiesOfSingleType) {
+                 if (ws.size < Ts.i.maxNumVisibleEntitiesOfSingleType) {
```

#### 3046. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26125-L26126` → after: `L26202-L26203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26202-L26203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26202-L26203) · [Before (L26125-L26126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26125-L26126)

```diff
-                 for (const lC of aC) xC[AC++] = PC().sqrDist(DC, CC.iZ.ZE(lC.UH));
-                 EC.set(lC, yC(xC, AC, oC.c.maxNumVisibleEntitiesOfSingleType - 1))
+                 for (const fs of ws) cs[Ks++] = Ds().sqrDist(Qs, ss.YC.oN(fs.tV));
+                 Ns.set(fs, Ms(cs, Ks, Ts.i.maxNumVisibleEntitiesOfSingleType - 1))
```

#### 3047. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26130` → after: `L26207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26207) · [Before (L26130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26130)

```diff
-             const lC = CC.iZ.ZE(DC.UH);
+             const fs = ss.YC.oN(Qs.tV);
```

#### 3048. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26135` → after: `L26212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26212) · [Before (L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26135)

```diff
-           if (!SC) CC: for (const CC of lC)
+           if (!Zs) ss: for (const ss of fs)
```

#### 3049. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26149-L26150` → after: `L26226-L26227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26226-L26227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26226-L26227) · [Before (L26149-L26150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26149-L26150)

```diff
-           iZ: aC
-         } = CC, bC = DC.UH, cC = aC.ZE(bC);
+           YC: ws
+         } = ss, Us = Qs.tV, Hs = ws.oN(Us);
```

#### 3050. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26152` → after: `L26229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26229) · [Before (L26152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26152)

```diff
-         let hC = DC.hideDist;
+         let as = Qs.hideDist;
```

#### 3051. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26155` → after: `L26232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26232) · [Before (L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26155)

```diff
-           (Math.abs(CC[0] - cC[0]) > vC || Math.abs(CC[1] - cC[1]) > vC || Math.abs(CC[2] - cC[2]) > vC) && (hC = DC.movingHideDist), PC().copy(CC, cC)
+           (Math.abs(ss[0] - Hs[0]) > vs || Math.abs(ss[1] - Hs[1]) > vs || Math.abs(ss[2] - Hs[2]) > vs) && (as = Qs.movingHideDist), Ds().copy(ss, Hs)
```

#### 3052. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26158` → after: `L26235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26235) · [Before (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26158)

```diff
-           QC = Math.max(hC, null !== (oC = DC.movingHideDist) && void 0 !== oC ? oC : 0),
+           Os = Math.max(as, null !== (Ts = Qs.movingHideDist) && void 0 !== Ts ? Ts : 0),
```

#### 3053. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26160` → after: `L26237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26237) · [Before (L26160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26160)

```diff
-           yC = rC && (DC.displayOutsideLoadedChunk || (0, KC.d)().Qp(Math.floor(cC[0]), Math.floor(cC[1]), Math.floor(cC[2])));
+           Ms = As && (Qs.displayOutsideLoadedChunk || (0, ls.e)().U_(Math.floor(Hs[0]), Math.floor(Hs[1]), Math.floor(Hs[2])));
```

#### 3054. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26162-L26164` → after: `L26239-L26241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26239-L26241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26239-L26241) · [Before (L26162-L26164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26162-L26164)

```diff
-         const iC = EC.get(DC.KL),
-           XC = DC._competesForCap && kC < hC * hC && (void 0 === iC || kC <= iC);
-         DC.isMeshShown !== XC && (XC ? (aC.YlC(bC) || (DC.addMeshComponent(), (0, LC.h)(CC, bC)), DC.addShadow && !aC.getState(bC, aC.names.Bc) && (aC.IH(bC, aC.names.Bc, {
+         const ys = Ns.get(Qs.HF),
+           es = Qs._competesForCap && Bs < as * as && (void 0 === ys || Bs <= ys);
+         Qs.isMeshShown !== es && (es ? (ws.MTs(Us) || (Qs.addMeshComponent(), (0, Fs.j)(ss, Us)), Qs.addShadow && !ws.getState(Us, ws.names.ZH) && (ws.JV(Us, ws.names.ZH, {
```

#### 3055. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26166` → after: `L26243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26243) · [Before (L26166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26166)

```diff
-         }), aC.getState(bC, aC.names.Bc).enabledCombinator = new AC.e)) : (DC.removeMeshComponent(), DC.addShadow && aC.getState(bC, aC.names.Bc) && aC.WH(bC, aC.names.Bc)), DC.isMeshShown = XC)
+         }), ws.getState(Us, ws.names.ZH).enabledCombinator = new Ks.b)) : (Qs.removeMeshComponent(), Qs.addShadow && ws.getState(Us, ws.names.ZH) && ws.rV(Us, ws.names.ZH)), Qs.isMeshShown = es)
```

#### 3056. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26184-L26186` → after: `L26261-L26263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26261-L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26261-L26263) · [Before (L26184-L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26184-L26186)

```diff
-         if (CC._competesForCap = DC, !CC.KL) return;
-         let lC = RC.get(CC.KL);
-         DC ? (lC || (lC = new Set, RC.set(CC.KL, lC)), lC.add(CC)) : lC && (lC.delete(CC), 0 === lC.size && (RC.delete(CC.KL), EC.delete(CC.KL)))
+         if (ss._competesForCap = Qs, !ss.HF) return;
+         let fs = ns.get(ss.HF);
+         Qs ? (fs || (fs = new Set, ns.set(ss.HF, fs)), fs.add(ss)) : fs && (fs.delete(ss), 0 === fs.size && (ns.delete(ss.HF), Ns.delete(ss.HF)))
```

#### 3057. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26190-L26193` → after: `L26267-L26270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26267-L26270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26267-L26270) · [Before (L26190-L26193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26190-L26193)

```diff
-         let oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.iZ.ZE(lC.UH);
-         const aC = Math.floor(oC[0] / hC),
-           PC = Math.floor(oC[1] / hC),
-           AC = Math.floor(oC[2] / hC),
+         let Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.YC.oN(fs.tV);
+         const ws = Math.floor(Ts[0] / as),
+           Ds = Math.floor(Ts[1] / as),
+           Ks = Math.floor(Ts[2] / as),
```

#### 3058. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26197` → after: `L26274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26274) · [Before (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26197)

```diff
-         const LC = `${aC}|${PC}|${AC}`,
+         const Fs = `${ws}|${Ds}|${Ks}`,
```

#### 3059. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26262` → after: `L26339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26339) · [Before (L26262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26262)

```diff
-       return Math.max(CC.hideDist, null !== (DC = CC.movingHideDist) && void 0 !== DC ? DC : 0)
+       return Math.max(ss.hideDist, null !== (Qs = ss.movingHideDist) && void 0 !== Qs ? Qs : 0)
```

#### 3060. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26266-L26268` → after: `L26343-L26345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26343-L26345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26343-L26345) · [Before (L26266-L26268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26266-L26268)

```diff
-       const lC = CC * hC,
-         oC = lC + hC;
-       return DC < lC ? lC - DC : DC > oC ? DC - oC : 0
+       const fs = ss * as,
+         Ts = fs + as;
+       return Qs < fs ? fs - Qs : Qs > Ts ? Qs - Ts : 0
```

#### 3061. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26271` → after: `L26348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26348) · [Before (L26271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26271)

```diff
-   40898: (CC, DC, lC) => {
+   40843: (ss, Qs, fs) => {
```

#### 3062. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26276-L26282` → after: `L26353-L26359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26353-L26359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26353-L26359) · [Before (L26276-L26282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26276-L26282)

```diff
-     var oC = lC(39628),
-       aC = lC(39131),
-       PC = lC(39204),
-       AC = lC(39194),
-       KC = lC(39688),
-       LC = lC(40162),
-       vC = lC(40174);
+     var Ts = fs(39558),
+       ws = fs(39038),
+       Ds = fs(39115),
+       Ks = fs(39106),
+       ls = fs(39616),
+       Fs = fs(40086),
+       vs = fs(40094);
```

#### 3063. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26289-L26290` → after: `L26366-L26367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26366-L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26366-L26367) · [Before (L26289-L26290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26289-L26290)

```diff
-           iH: null,
-           vaC: null,
+           lV: null,
+           rws: null,
```

#### 3064. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26306-L26307` → after: `L26383-L26384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26383-L26384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26383-L26384) · [Before (L26306-L26307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26306-L26307)

```diff
-         xZ: function(DC, lC) {
-           for (const oC of lC) oC.vaC.baC && ((0, aC.pausesOutOfView)(CC, oC.UH, oC.iH) ? (oC._posePaused = !0, hC(CC, oC, DC)) : QC(CC, oC, DC))
+         gC: function(Qs, fs) {
+           for (const Ts of fs) Ts.rws.uws && ((0, ws.pausesOutOfView)(ss, Ts.tV, Ts.lV) ? (Ts._posePaused = !0, as(ss, Ts, Qs)) : Os(ss, Ts, Qs))
```

#### 3065. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26313` → after: `L26390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26390) · [Before (L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26313)

```diff
-       const lC = CC.iZ.BoC(DC);
+       const fs = ss.YC.RTs(Qs);
```

#### 3066. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26317-L26318` → after: `L26394-L26395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26394-L26395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26394-L26395) · [Before (L26317-L26318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26317-L26318)

```diff
-     function hC(CC, DC, lC) {
-       const oC = CC.iZ.ooC(DC.UH);
+     function as(ss, Qs, fs) {
+       const Ts = ss.YC.GTs(Qs.tV);
```

#### 3067. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26321` → after: `L26398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26398) · [Before (L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26321)

```diff
-       (0, vC.e)(CC, DC.UH) || "gliding" === aC || "driving" === aC || (XC(CC, DC) ? RC(CC, DC, oC) : "zombie" !== aC && EC(CC, DC, oC, kC(CC, DC), lC))
+       (0, vs.b)(ss, Qs.tV) || "gliding" === ws || "driving" === ws || (es(ss, Qs) ? ns(ss, Qs, Ts) : "zombie" !== ws && Ns(ss, Qs, Ts, Bs(ss, Qs), fs))
```

#### 3068. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26325` → after: `L26402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26402) · [Before (L26325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26325)

```diff
-       return CC.iZ.getState(DC.UH, "animator")
+       return ss.YC.getState(Qs.tV, "animator")
```

#### 3069. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26331` → after: `L26408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26408) · [Before (L26331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26331)

```diff
-       const aC = CC.iZ.ooC(DC.UH),
+       const ws = ss.YC.GTs(Qs.tV),
```

#### 3070. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26335-L26340` → after: `L26412-L26417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26412-L26417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26412-L26417) · [Before (L26335-L26340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26335-L26340)

```diff
-         cC = DC.UH === CC.GV ? KC.b.getPlayerFacingPitch(CC) : aC.cameraPitch,
-         hC = null === (oC = CC.iZ.uoC(DC.UH)) || void 0 === oC ? void 0 : oC.qB,
-         QC = null === hC || void 0 === hC ? void 0 : hC.isGun(),
-         yC = (0, vC.e)(CC, DC.UH),
-         BC = QC ? hC.getThirdPersonArmPitchFromReloading() : 0,
-         sC = (0, LC.getRigController)(CC, DC.UH),
+         Hs = Qs.tV === ss.qm ? ls.c.getPlayerFacingPitch(ss) : ws.cameraPitch,
+         as = null === (Ts = ss.YC.bTs(Qs.tV)) || void 0 === Ts ? void 0 : Ts.uC,
+         Os = null === as || void 0 === as ? void 0 : as.isGun(),
+         Ms = (0, vs.b)(ss, Qs.tV),
+         Ls = Os ? as.getThirdPersonArmPitchFromReloading() : 0,
+         ds = (0, Fs.getRigController)(ss, Qs.tV),
```

#### 3071. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26368` → after: `L26445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26445) · [Before (L26368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26368)

```diff
-         vC = KC ? CC.iZ.getState(DC.UH, "updateWalkingState").walkingAngle : 0;
+         vs = ls ? ss.YC.getState(Qs.tV, "updateWalkingState").walkingAngle : 0;
```

#### 3072. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26381` → after: `L26458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26458) · [Before (L26381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26381)

```diff
-       return (0, LC.rigHasAction)(CC, DC.UH, oC.m)
+       return (0, Fs.rigHasAction)(ss, Qs.tV, Ts.n)
```

#### 3073. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26385` → after: `L26462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26462) · [Before (L26385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26385)

```diff
-       (!DC.consumedNetworkArmSwing || lC.armSwinging && !(0, LC.rigActionPlaying)(CC, DC.UH, oC.m)) && (0, LC.playRigAction)(CC, DC.UH, oC.m), DC.consumedNetworkArmSwing = !0, DC._queuedSwing = !1
+       (!Qs.consumedNetworkArmSwing || fs.armSwinging && !(0, Fs.rigActionPlaying)(ss, Qs.tV, Ts.n)) && (0, Fs.playRigAction)(ss, Qs.tV, Ts.n), Qs.consumedNetworkArmSwing = !0, Qs._queuedSwing = !1
```

#### 3074. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26390` → after: `L26467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26467) · [Before (L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26390)

```diff
-       const KC = CC.QJ,
+       const ls = ss.kp,
```

#### 3075. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26393` → after: `L26470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26470) · [Before (L26393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26393)

```diff
-           RP: vC
+           jD: vs
```

#### 3076. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26409-L26410` → after: `L26486-L26487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26486-L26487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26486-L26487) · [Before (L26409-L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26409-L26410)

```diff
-       const lC = CC.iZ.ooC(DC.UH),
-         oC = DC.UH === CC.GV ? KC.b.getPlayerFacingPitch(CC) : lC.cameraPitch,
+       const fs = ss.YC.GTs(Qs.tV),
+         Ts = Qs.tV === ss.qm ? ls.c.getPlayerFacingPitch(ss) : fs.cameraPitch,
```

#### 3077. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26418` → after: `L26495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26495) · [Before (L26418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26418)

```diff
-       } = CC.iZ.getState(DC.UH, "updateWalkingState"), aC = kC(CC, DC);
+       } = ss.YC.getState(Qs.tV, "updateWalkingState"), ws = Bs(ss, Qs);
```

#### 3078. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26429-L26431` → after: `L26506-L26508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26506-L26508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26506-L26508) · [Before (L26429-L26431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26429-L26431)

```diff
-     const BC = (0, PC.g)({
-       RP: 250,
-       xP: {
+     const Ls = (0, Ds.f)({
+       jD: 250,
+       kD: {
```

#### 3079. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26436` → after: `L26513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26513) · [Before (L26436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26436)

```diff
-               uP: "catmull-rom-spline",
+               LD: "catmull-rom-spline",
```

#### 3080. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26442` → after: `L26519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26519) · [Before (L26442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26442)

```diff
-               uP: "catmull-rom-spline",
+               LD: "catmull-rom-spline",
```

#### 3081. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26448` → after: `L26525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26525) · [Before (L26448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26448)

```diff
-               uP: "catmull-rom-spline",
+               LD: "catmull-rom-spline",
```

#### 3082. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26454` → after: `L26531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26531) · [Before (L26454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26454)

```diff
-               uP: "catmull-rom-spline",
+               LD: "catmull-rom-spline",
```

#### 3083. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26460` → after: `L26537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26537) · [Before (L26460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26460)

```diff
-               uP: "catmull-rom-spline",
+               LD: "catmull-rom-spline",
```

#### 3084. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26468` → after: `L26545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26545) · [Before (L26468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26468)

```diff
-   41036: (CC, DC, lC) => {
+   41005: (ss, Qs, fs) => {
```

#### 3085. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26472` → after: `L26549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26549) · [Before (L26472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26472)

```diff
-     var oC = lC(2551);
+     var Ts = fs(2438);
```

#### 3086. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26484` → after: `L26561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26561) · [Before (L26484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26484)

```diff
-         bZ: function(CC, lC) {
+         zC: function(ss, fs) {
```

#### 3087. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26493-L26494` → after: `L26570-L26571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26570-L26571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26570-L26571) · [Before (L26493-L26494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26493-L26494)

```diff
-         const lC = CC.iZ.ZE(DC.UH),
-           aC = (0, oC.d)().Qp(lC[0], lC[1], lC[2]);
+         const fs = ss.YC.oN(Qs.tV),
+           ws = (0, Ts.e)().U_(fs[0], fs[1], fs[2]);
```

#### 3088. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26499` → after: `L26576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26576) · [Before (L26499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26499)

```diff
-   40938: (CC, DC, lC) => {
+   40888: (ss, Qs, fs) => {
```

#### 3089. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26504-L26511` → after: `L26581-L26588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26581-L26588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26581-L26588) · [Before (L26504-L26511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26504-L26511)

```diff
-     var oC = lC(39266),
-       aC = lC(38498),
-       PC = lC(39136),
-       AC = lC(39998),
-       KC = lC(39431);
-     const LC = PC.tQ.Up(),
-       vC = new PC.tQ(0, -.5, .5),
-       bC = new PC.tQ(.16, .01, .1).scaleInPlace(1.4),
+     var Ts = fs(39164),
+       ws = fs(38455),
+       Ds = fs(39044),
+       Ks = fs(39909),
+       ls = fs(39326);
+     const Fs = Ds.rO.Up(),
+       vs = new Ds.rO(0, -.5, .5),
+       Us = new Ds.rO(.16, .01, .1).scaleInPlace(1.4),
```

#### 3090. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26513` → after: `L26590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26590) · [Before (L26513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26513)

```diff
-       hC = new oC.Color3(.8, .8, .8),
+       as = new Ts.Color3(.8, .8, .8),
```

#### 3091. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26538-L26540` → after: `L26615-L26617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26615-L26617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26615-L26617) · [Before (L26538-L26540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26538-L26540)

```diff
-         bZ: function(DC, lC) {
-           if (lC._targetEId = (0, aC.c)(lC.lineToEId), !CC.iZ.v_(lC.UH)) return console.warn(`Skipping line from entity ${lC.UH}, which has no position`), void CC.iZ.WH(lC.UH, "lineToEntity");
-           lC._thisPos = PC.tQ.Zero(), lC._targetPos = PC.tQ.Zero(), lC._forward = PC.tQ.Zero(), lC._right = PC.tQ.Zero(), lC._up = PC.tQ.Zero(), lC._quat = PC.Quaternion.Zero(), lC._displacement = PC.tQ.Zero(), lC._cameraOffset = PC.tQ.Zero(), lC._initialCameraOffset = PC.tQ.Zero … [truncated]
+         zC: function(Qs, fs) {
+           if (fs._targetEId = (0, ws.c)(fs.lineToEId), !ss.YC.E_(fs.tV)) return console.warn(`Skipping line from entity ${fs.tV}, which has no position`), void ss.YC.rV(fs.tV, "lineToEntity");
+           fs._thisPos = Ds.rO.Zero(), fs._targetPos = Ds.rO.Zero(), fs._forward = Ds.rO.Zero(), fs._right = Ds.rO.Zero(), fs._up = Ds.rO.Zero(), fs._quat = Ds.Quaternion.Zero(), fs._displacement = Ds.rO.Zero(), fs._cameraOffset = Ds.rO.Zero(), fs._initialCameraOffset = Ds.rO.Zero … [truncated]
```

#### 3092. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26551` → after: `L26628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26628) · [Before (L26551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26551)

```diff
-           }()), lC._line.color = hC, lC._line.zr = !1, CC.wc.Nr(lC._line)
+           }()), fs._line.color = as, fs._line.iA = !1, ss.jH.EA(fs._line)
```

#### 3093. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26553` → after: `L26630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26630) · [Before (L26553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26553)

```diff
-         VJ: function(CC, DC) {
+         Bx: function(ss, Qs) {
```

#### 3094. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26556` → after: `L26633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26633) · [Before (L26556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26556)

```diff
-         xZ: function(DC, lC) {
+         gC: function(Qs, fs) {
```

#### 3095. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26563-L26566` → after: `L26640-L26643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26640-L26643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26640-L26643) · [Before (L26563-L26566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26563-L26566)

```diff
-       const lC = CC.iZ.v_(DC._targetEId);
-       if (!lC) return DC._line.fn(!1), void(DC._enabled = null);
-       const oC = DC._thisPos.Nb(CC.iZ.v_(DC.UH).q_);
-       (0, KC.n)(DC._line, oC.x, oC.y, oC.z);
+       const fs = ss.YC.E_(Qs._targetEId);
+       if (!fs) return Qs._line.JG(!1), void(Qs._enabled = null);
+       const Ts = Qs._thisPos.sH(ss.YC.E_(Qs.tV).K4);
+       (0, ls.t)(Qs._line, Ts.x, Ts.y, Ts.z);
```

#### 3096. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26570-L26572` → after: `L26647-L26649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26647-L26649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26647-L26649) · [Before (L26570-L26572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26570-L26572)

```diff
-               AC = CC.iZ.BoC(DC._targetEId);
-             if (!AC) return aC.Nb(oC.q_), RC.NON_HUMANOID;
-             const KC = CC.wc.kH,
+               Ks = ss.YC.RTs(Qs._targetEId);
+             if (!Ks) return ws.sH(Ts.K4), ns.NON_HUMANOID;
+             const ls = ss.jH.KV,
```

#### 3097. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26574` → after: `L26651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26651) · [Before (L26574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26574)

```diff
-                 iH: LC
+                 lV: Fs
```

#### 3098. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26579` → after: `L26656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26656) · [Before (L26579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26579)

```diff
-               return PC.tQ.TransformCoordinatesToRef(vC, CC, aC), RC.THIRD_PERSON_HUMANOID
+               return Ds.rO.TransformCoordinatesToRef(vs, ss, ws), ns.THIRD_PERSON_HUMANOID
```

#### 3099. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26581-L26586` → after: `L26658-L26663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26658-L26663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26658-L26663) · [Before (L26581-L26586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26581-L26586)

```diff
-             if (DC._targetEId !== CC.GV) return aC.Nb(oC.q_), aC.y += .8, RC.THIRD_PERSON_HUMANOID;
-             const hC = CC.camera.pitch + CC.camera.Xy[0],
-               kC = CC.camera.heading + CC.camera.Xy[1],
-               QC = CC.camera.vc + CC.camera.Xy[2];
-             PC.Quaternion.RotationYawPitchRollToRef(kC, hC, QC, DC._quat), bC.rotateByQuaternionToRef(DC._quat, aC);
-             const rC = CC.iZ.v_(CC.camera.A_).q_;
+             if (Qs._targetEId !== ss.qm) return ws.sH(Ts.K4), ws.y += .8, ns.THIRD_PERSON_HUMANOID;
+             const as = ss.camera.pitch + ss.camera.TM[0],
+               Bs = ss.camera.heading + ss.camera.TM[1],
+               Os = ss.camera.UH + ss.camera.TM[2];
+             Ds.Quaternion.RotationYawPitchRollToRef(Bs, as, Os, Qs._quat), Us.rotateByQuaternionToRef(Qs._quat, ws);
+             const As = ss.YC.E_(ss.camera.q_).K4;
```

#### 3100. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26590` → after: `L26667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26667) · [Before (L26590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26590)

```diff
-           DC._targetPos.subtractToRef(lC, DC._displacement), null === DC._enabled ? aC === RC.FIRST_PERSON_HUMANOID ? (DC._initialCameraOffset.mF(DC._cameraOffset), DC._enabled = !1, DC._line.fn(!1)) : (DC._enabled = !0, DC._line.fn(!0)) : !1 !== DC._enabled || aC === RC.FIRST_PE … [truncated]
+           Qs._targetPos.subtractToRef(fs, Qs._displacement), null === Qs._enabled ? ws === ns.FIRST_PERSON_HUMANOID ? (Qs._initialCameraOffset.RJ(Qs._cameraOffset), Qs._enabled = !1, Qs._line.JG(!1)) : (Qs._enabled = !0, Qs._line.JG(!0)) : !1 !== Qs._enabled || ws === ns.FIRST_PE … [truncated]
```

#### 3101. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26594-L26598` → after: `L26671-L26675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26671-L26675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26671-L26675) · [Before (L26594-L26598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26594-L26598)

```diff
-         hC = aC.normalizeToRef(DC._forward),
-         yC = PC.tQ.CrossToRef(LC, hC, DC._right).normalizeToRef(DC._right),
-         iC = PC.tQ.CrossToRef(hC, yC, DC._up),
-         XC = PC.Quaternion.RotationQuaternionFromAxisToRef(yC, iC, hC, DC._quat);
-       (0, KC.o)(DC._line, XC.x, XC.y, XC.z, XC.w);
+         as = ws.normalizeToRef(Qs._forward),
+         Ms = Ds.rO.CrossToRef(Fs, as, Qs._right).normalizeToRef(Qs._right),
+         ys = Ds.rO.CrossToRef(as, Ms, Qs._up),
+         es = Ds.Quaternion.RotationQuaternionFromAxisToRef(Ms, ys, as, Qs._quat);
+       (0, ls.x)(Qs._line, es.x, es.y, es.z, es.w);
```

#### 3102. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26600` → after: `L26677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26677) · [Before (L26600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26600)

```diff
-       DC._line.xc.set(1, EC, AC)
+       Qs._line.cH.set(1, Ns, Ks)
```

#### 3103. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26606` → after: `L26683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26683) · [Before (L26606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26606)

```diff
-   41042: (CC, DC, lC) => {
+   41007: (ss, Qs, fs) => {
```

#### 3104. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26611-L26613` → after: `L26688-L26690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26688-L26690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26688-L26690) · [Before (L26611-L26613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26611-L26613)

```diff
-     var oC = lC(2536),
-       aC = lC(38541),
-       PC = lC(393),
+     var Ts = fs(2421),
+       ws = fs(38494),
+       Ds = fs(363),
```

#### 3105. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26615-L26623` → after: `L26692-L26700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26692-L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26692-L26700) · [Before (L26615-L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26615-L26623)

```diff
-       KC = lC(29),
-       LC = lC(2238),
-       vC = lC(2178),
-       bC = lC(7668),
-       cC = lC(22),
-       hC = lC(839),
-       kC = lC(2551),
-       QC = lC(1355),
-       rC = lC(382);
+       ls = fs(28),
+       Fs = fs(2169),
+       vs = fs(2110),
+       Us = fs(7623),
+       Hs = fs(20),
+       as = fs(795),
+       Bs = fs(2438),
+       Os = fs(1303),
+       As = fs(351);
```

#### 3106. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26628` → after: `L26705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26705) · [Before (L26628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26628)

```diff
-       return (0, hC.C)((0, hC.r)(cC.e.get("clientEscMenuOptions")))
+       return (0, as.C)((0, as.p)(Hs.d.get("clientEscMenuOptions")))
```

#### 3107. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26635` → after: `L26712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26712) · [Before (L26635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26635)

```diff
-         const DC = (0, kC.d)().getEyeCappingBodyHeight(CC.GV);
+         const Qs = (0, Bs.e)().getEyeCappingBodyHeight(ss.qm);
```

#### 3108. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26637-L26638` → after: `L26714-L26715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26714-L26715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26714-L26715) · [Before (L26637-L26638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26637-L26638)

```diff
-         const lC = CC.wc.K9();
-         return (0, hC.x)(DC, lC.near, lC.fov, (0, hC.u)(CC.wc.engine))
+         const fs = ss.jH.sss();
+         return (0, as.v)(Qs, fs.near, fs.fov, (0, as.r)(ss.jH.engine))
```

#### 3109. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26640-L26641` → after: `L26717-L26718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26717-L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26717-L26718) · [Before (L26640-L26641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26640-L26641)

```diff
-       return LC.d.subscribe("movementBasedFovScale", (CC => {
-         DC = "number" === typeof CC && isFinite(CC) ? CC : 1
+       return Fs.b.subscribe("movementBasedFovScale", (ss => {
+         Qs = "number" === typeof ss && isFinite(ss) ? ss : 1
```

#### 3110. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26644-L26646` → after: `L26721-L26723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26721-L26723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26721-L26723) · [Before (L26644-L26646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26644-L26646)

```diff
-       })), KC.h.subscribe(`entityScale|${CC.GV}`, (function() {
-         const DC = CC.iZ.toC(CC.camera.A_);
-         DC && ((0, kC.d)().removeFromEyeHeightCache(CC.GV), DC.offset[1] = Math.min((0, kC.d)().getLifeformEyeHeight(CC.GV), lC()))
+       })), ls.k.subscribe(`entityScale|${ss.qm}`, (function() {
+         const Qs = ss.YC.Kws(ss.camera.q_);
+         Qs && ((0, Bs.e)().removeFromEyeHeightCache(ss.qm), Qs.offset[1] = Math.min((0, Bs.e)().getLifeformEyeHeight(ss.qm), fs()))
```

#### 3111. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26659` → after: `L26736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26736) · [Before (L26659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26659)

```diff
-         xZ: function(oC, aC) {
+         gC: function(Ts, ws) {
```

#### 3112. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26661-L26665` → after: `L26738-L26742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26738-L26742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26738-L26742) · [Before (L26661-L26665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26661-L26665)

```diff
-             const aC = CC.iZ.toC(CC.camera.A_),
-               KC = CC.iZ.getState(PC.UH, "movement"),
-               LC = CC.iZ.qlC(PC.UH).physicsState,
-               XC = CC.iZ.RY(PC.UH);
-             AC().set(yC, XC.Zy[0], LC.type === bC.k.GLIDER ? XC.Zy[1] : 0, XC.Zy[2]);
+             const ws = ss.YC.Kws(ss.camera.q_),
+               ls = ss.YC.getState(Ds.tV, "movement"),
+               Fs = ss.YC.fTs(Ds.tV).physicsState,
+               es = ss.YC.yX(Ds.tV);
+             Ks().set(Ms, es.vM[0], Fs.type === Us.s.GLIDER ? es.vM[1] : 0, es.vM[2]);
```
