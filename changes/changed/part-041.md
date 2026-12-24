# Changed — Bundle Modifications Report (Part 041 / 087)

- **Updated at**: `2026-12-24T23:15 JST`
- **Part**: `41 / 87` (**388** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (339 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00)

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1305-L1306` → after: `L1305-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1305-L1306) · [Before (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1305-L1306)

```diff
-       const [KV, yV] = (0, GF.h)(lV, fV), IV = iF(VV, GV + KV, FV, kV + yV);
-       return null !== IV && IV.rot === lV && IV.half === GF.o[fV]
+       const [li, Gi] = (0, eU.o)(Wi, mi), Ii = mU(ii, ui + li, Ui, ei + Gi);
+       return null !== Ii && Ii.rot === Wi && Ii.half === eU.r[mi]
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1312-L1314` → after: `L1312-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1312-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1312-L1314) · [Before (L1312-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1312-L1314)

```diff
-     var yF = FV(9886),
-       IF = FV(65193),
-       dF = FV(9895);
+     var vU = Ui(10103),
+       SU = Ui(65248),
+       PU = Ui(10108);
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1319-L1320` → after: `L1319-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1319-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1319-L1343) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1319-L1320)

```diff
-         return GV === dF.m || void 0 === (0, IF.D)(VV) || (0, IF.i)(VV) === (0, dF.I)(GV)
-       }(VV, GV) : !kV || void 0 === (0, IF.D)(VV) || GV === dF.m)
+         return ui === PU.m || void 0 === (0, SU.C)(ii) || (0, SU.g)(ii) === (0, PU.K)(ui)
+       }(ii, ui) : !ei || void 0 === (0, SU.C)(ii) || ui === PU.m)
+     }
+ 
+     function XU(ii, ui, Ui, ei, Ri, Wi) {
+       let mi = 0;
+       for (const li of DU) {
+         const [Gi, Ii, vi] = vU.j[li], Si = ii(ui + Gi, Ui + Ii, ei + vi), Pi = (0, SU.m)(Si);
+         if (0 === Pi || (0, SU.t)(Si) !== Ri) continue;
+         const Di = 1 << (1 ^ li),
+           Zi = Pi === PU.m ? (0, SU.p)(Si) : (0, PU.E)(Pi, 0),
+           Xi = Pi === PU.m || void 0 === (0, SU.C)(Si) || 0 !== ((0, SU.g)(Si) & Di),
+           Qi = Pi !== PU.m || 0 !== (Wi & 1 << li);
+         Zi & Di && Xi && Qi && (mi |= 1 << li)
+       }
+       return mi
+ ... (9 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1324-L1325` → after: `L1347-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1347-L1348) · [Before (L1324-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1324-L1325)

```diff
-       const lV = (0, IF.i)(iV),
-         fV = (0, IF.m)(iV);
+       const Wi = (0, SU.g)(Ri),
+         mi = (0, SU.j)(Ri);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1328` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1351) · [Before (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1328)

```diff
-       return yF.h.forEach(((lV, yV) => {
+       return vU.j.forEach(((Wi, Gi) => {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1332-L1334` → after: `L1355-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1355-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1355-L1357) · [Before (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1332-L1334)

```diff
-         (0, IF.I)(MV, iV) || function(VV, GV, FV) {
-           const kV = (0, IF.u)(VV);
-           return 0 === (dF.o & 1 << FV) && void 0 !== kV && (0, IF.u)(GV) === kV && 0 !== ((0, IF.q)(GV) & 1 << (0, yF.p)(FV))
+         (0, SU.J)(Pi, Ri) || function(ii, ui, Ui) {
+           const ei = (0, SU.t)(ii);
+           return 0 === (PU.q & 1 << Ui) && void 0 !== ei && (0, SU.t)(ui) === ei && 0 !== ((0, SU.p)(ui) & 1 << (0, vU.q)(Ui))
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1336` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1359) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1336)

```diff
-       })), KV === lV ? iV : (0, IF.G)(iV, KV)
+       })), li === Wi ? Ri : (0, SU.G)(Ri, li)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1338-L1339` → after: `L1361-L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1361-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1361-L1362) · [Before (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1338-L1339)

```diff
-     var jF = FV(65395),
-       RF = FV(6231);
+     var YU = Ui(65508),
+       dU = Ui(6528);
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1342` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1365) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1342)

```diff
-       const GV = rV.l[VV];
+       const ui = ci.n[ii];
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1350` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1373) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1350)

```diff
-       return "door" !== rV.l[FV].model || FV.startsWith("_") || null === kV || null === iV ? null : {
+       return "door" !== ci.n[Ui].model || Ui.startsWith("_") || null === ei || null === Ri ? null : {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1354` → after: `L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1377) · [Before (L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1354)

```diff
-         hingeRight: (0, RF.j)(lV)
+         hingeRight: (0, dU.e)(Wi)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1365` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1388) · [Before (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1365)

```diff
-       return iV ? (0, rV.n)((0, RF.p)(GV, FV, kV)) : 1 !== FV || kV ? (0, rV.n)(`${GV}|meta|rot${FV}|${kV?"open":"closed"}`) : (0, rV.n)(GV)
+       return Ri ? (0, ci.q)((0, dU.j)(ui, Ui, ei)) : 1 !== Ui || ei ? (0, ci.q)(`${ui}|meta|rot${Ui}|${ei?"open":"closed"}`) : (0, ci.q)(ui)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1373` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1396) · [Before (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1373)

```diff
-         return "Stairs" === (null === (GV = rV.l[VV]) || void 0 === GV ? void 0 : GV.model)
+         return "Stairs" === (null === (ui = ci.n[ii]) || void 0 === ui ? void 0 : ui.model)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1381-L1382` → after: `L1404-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1404-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1404-L1405) · [Before (L1381-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1381-L1382)

```diff
-           KV = lV.half === uG.e.top ? "top" : "bot";
-         return (0, rV.n)(`${rV.l[iV].meta.rootName}|meta|rot${lV.rot}|${KV}${null===fV?"":`|${fV}`}`)
+           li = Wi.half === cu.b.top ? "top" : "bot";
+         return (0, ci.q)(`${ci.n[Ri].meta.rootName}|meta|rot${Wi.rot}|${li}${null===mi?"":`|${mi}`}`)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1388` → after: `L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1411) · [Before (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1388)

```diff
-         } = rV.l[VV].meta;
+         } = ci.n[ii].meta;
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1423` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1446) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1423)

```diff
-         this.reshapeOffsets = UG, this.rootIds = new Set(CG.h.map((VV => (0, rV.n)(VV))))
+         this.reshapeOffsets = Nu, this.rootIds = new Set(fu.f.map((ii => (0, ci.q)(ii))))
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1427` → after: `L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1450) · [Before (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1427)

```diff
-         const FV = null === (GV = rV.l[VV]) || void 0 === GV ? void 0 : GV.meta;
+         const Ui = null === (ui = ci.n[ii]) || void 0 === ui ? void 0 : ui.meta;
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1434` → after: `L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1457) · [Before (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1434)

```diff
-         return rV.l[VV].meta.rootName === CG.o ? null : CG.o
+         return ci.n[ii].meta.rootName === fu.i ? null : fu.i
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1441` → after: `L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1464) · [Before (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1441)

```diff
-         } = rV.l[iV].meta;
+         } = ci.n[Ri].meta;
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1443` → after: `L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1466) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1443)

```diff
-         return CG.x[KV].forEach(((iV, fV) => {
+         return fu.r[li].forEach(((Ri, mi) => {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1446` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1469) · [Before (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1446)

```diff
-           const LV = null === (IV = rV.l[VV(GV + dV, FV + XV, kV + MV)]) || void 0 === IV ? void 0 : IV.meta;
+           const Di = null === (Ii = ci.n[ii(ui + vi, Ui + Si, ei + Pi)]) || void 0 === Ii ? void 0 : Ii.meta;
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1448` → after: `L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1471) · [Before (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1448)

```diff
-         })), (0, rV.n)((0, CG.e)(fV, KV, yV))
+         })), (0, ci.q)((0, fu.d)(mi, li, Gi))
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1450` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1473) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1450)

```diff
-     }, ...JG.e.map((VV => new EG.c(VV))), new class {
+     }, ...yu.e.map((ii => new Ku.e(ii))), new class {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1460` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1483) · [Before (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1460)

```diff
-         return NG.has(GV) || zG.has(GV) || GV === nG || GV === PG.h || void 0 !== PG.e[GV]
+         return pu.has(ui) || Lu.has(ui) || ui === Ju || ui === Mu.h || void 0 !== Mu.c[ui]
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1466-L1467` → after: `L1489-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1489-L1490) · [Before (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1466-L1467)

```diff
-         } = rV.l[iV].meta;
-         return fV === PG.h ? lV ? iV : function(VV, GV, FV, kV, iV) {
+         } = ci.n[Ri].meta;
+         return mi === Mu.h ? Wi ? Ri : function(ii, ui, Ui, ei, Ri) {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1469` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1492) · [Before (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1469)

```diff
-           for (let KV = 1; KV <= PG.H; KV++) {
+           for (let li = 1; li <= Mu.N; li++) {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1471` → after: `L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1494) · [Before (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1471)

```diff
-             if (hG(dV) === PG.h && rV.l[dV].meta.rot === iV && HG(GV, FV, kV, yV, IV)) return (0, rV.n)((0, PG.Y)(iV, !QG(dV)))
+             if (iU(vi) === Mu.h && ci.n[vi].meta.rot === Ri && bu(ui, Ui, ei, Gi, Ii)) return (0, ci.q)((0, Mu.fb)(Ri, !uU(vi)))
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1473-L1474` → after: `L1496-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1496-L1497) · [Before (L1473-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1473-L1474)

```diff
-           return (0, rV.n)((0, PG.Y)(iV, !1))
-         }(VV, GV, FV, kV, KV) : (0, rV.n)((0, PG.L)(fV, KV, function(VV, GV, FV, kV, iV) {
+           return (0, ci.q)((0, Mu.fb)(Ri, !1))
+         }(ii, ui, Ui, ei, li) : (0, ci.q)((0, Mu.Q)(mi, li, function(ii, ui, Ui, ei, Ri) {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1477` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1500) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1477)

```diff
-             const iV = null === (kV = rV.l[VV]) || void 0 === kV ? void 0 : kV.meta;
+             const Ri = null === (ei = ci.n[ii]) || void 0 === ei ? void 0 : ei.meta;
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1485-L1486` → after: `L1508-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1508-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1508-L1509) · [Before (L1485-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1485-L1486)

```diff
-             const IV = rV.l[VV].name;
-             return (lV === nG ? (0, PG.V)(IV, KV, yV) : lV === xG ? [(0, PG.M)(IV, KV, yV)] : []).some((VV => {
+             const Ii = ci.n[ii].name;
+             return (Wi === Ju ? (0, Mu.db)(Ii, li, Gi) : Wi === wu ? [(0, Mu.S)(Ii, li, Gi)] : []).some((ii => {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1490` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1513) · [Before (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1490)

```diff
-           }(VV(GV + iV, FV, kV + lV), iV, lV), yV = VV(GV - lV, FV, kV - fV), IV = hG(yV) === nG && rV.l[yV].meta.rot === iV, dV = 1 === PG.e[hG(VV(GV, FV - 1, kV))] || -1 === PG.e[hG(VV(GV, FV + 1, kV))];
+           }(ii(ui + Ri, Ui, ei + Wi), Ri, Wi), Gi = ii(ui - Wi, Ui, ei - mi), Ii = iU(Gi) === Ju && ci.n[Gi].meta.rot === Ri, vi = 1 === Mu.c[iU(ii(ui, Ui - 1, ei))] || -1 === Mu.c[iU(ii(ui, Ui + 1, ei))];
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1500` → after: `L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1523) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1500)

```diff
-         this.reshapeOffsets = FF, this.rootId = (0, rV.n)(GF.k)
+         this.reshapeOffsets = RU, this.rootId = (0, ci.q)(eU.q)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1504` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1527) · [Before (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1504)

```diff
-         return (null === (GV = rV.l[VV]) || void 0 === GV ? void 0 : GV.meta.rootId) === this.rootId
+         return (null === (ui = ci.n[ii]) || void 0 === ui ? void 0 : ui.meta.rootId) === this.rootId
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1511` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1534) · [Before (L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1511)

```diff
-         return lV ? (0, rV.n)(lF(KV.rot, this.reshapedHalf(VV, GV, FV, kV, KV))) : (0, rV.n)(lF(KV.rot, fV ? null : this.placedHalf(VV, GV, FV, kV, KV.rot)))
+         return Wi ? (0, ci.q)(lU(li.rot, this.reshapedHalf(ii, ui, Ui, ei, li))) : (0, ci.q)(lU(li.rot, mi ? null : this.placedHalf(ii, ui, Ui, ei, li.rot)))
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1514` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1537) · [Before (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1514)

```diff
-         const [lV, fV] = VF.b[iV];
+         const [Wi, mi] = UU.d[Ri];
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1529-L1530` → after: `L1552-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1552-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1552-L1553) · [Before (L1529-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1529-L1530)

```diff
-           const [fV, KV] = (0, GF.h)(iV.rot, lV), yV = iF(VV, GV + fV, FV, kV + KV);
-           if (null !== yV && yV.rot === iV.rot && yV.half === GF.o[lV]) return lV
+           const [mi, li] = (0, eU.o)(Ri.rot, Wi), Gi = mU(ii, ui + mi, Ui, ei + li);
+           if (null !== Gi && Gi.rot === Ri.rot && Gi.half === eU.r[Wi]) return Wi
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1536` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1559) · [Before (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1536)

```diff
-         this.reshapeOffsets = yF.h
+         this.reshapeOffsets = vU.j
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1539` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1562) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1539)

```diff
-         return void 0 !== (0, IF.D)(VV) || 0 !== (0, IF.p)(VV)
+         return void 0 !== (0, SU.C)(ii) || 0 !== (0, SU.m)(ii)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1545` → after: `L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1568) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1545)

```diff
-         if (MF(iV, (0, IF.p)(iV), lV, fV)) return lV && void 0 !== KV && ! function(VV, GV, FV, kV) {
+         if (ZU(Ri, (0, SU.m)(Ri), Wi, mi)) return Wi && void 0 !== li && ! function(ii, ui, Ui, ei) {
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1547` → after: `L1570-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1570-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1570-L1572) · [Before (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1547)

```diff
-             let [iV, lV, fV] = VV;
+             let {
+               pos: [Ri, Wi, mi]
+             } = ii;
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1550` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1575) · [Before (L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1550)

```diff
-         }(KV, GV, FV, kV) ? iV : this.standingPane(VV, GV, FV, kV, iV, lV);
+         }(li, ui, Ui, ei) ? Ri : this.standingPane(ii, ui, Ui, ei, Ri, Wi, li);
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1552-L1553` → after: `L1577-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1577-L1578) · [Before (L1552-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1552-L1553)

```diff
-         const yV = (0, IF.e)(iV);
-         return (0, IF.G)(iV, fV ? yV : yV | (0, IF.m)(iV))
+         const Gi = (0, SU.c)(Ri);
+         return (0, SU.G)(Ri, mi ? Gi : Gi | (0, SU.j)(Ri))
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1555-L1556` → after: `L1580-L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1580-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1580-L1581) · [Before (L1555-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1555-L1556)

```diff
-       standingPane(VV, GV, FV, kV, iV, lV) {
-         const fV = (0, IF.u)(iV);
+       standingPane(ii, ui, Ui, ei, Ri, Wi, mi) {
+         const li = (0, SU.t)(Ri);
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1558-L1573` → after: `L1583-L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1583-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1583-L1596) · [Before (L1558-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1558-L1573)

```diff
-         const KV = void 0 === (0, IF.D)(iV),
-           yV = (0, IF.p)(iV),
-           IV = 0 === yV ? 0 : yV === dF.m ? (0, IF.q)(iV) : (0, dF.B)(yV, 0),
-           dV = function(VV, GV, FV, kV, iV, lV) {
-             let fV = 0;
-             for (const KV of XF) {
-               const [yV, IV, dV] = yF.h[KV], XV = VV(GV + yV, FV + IV, kV + dV), MV = (0, IF.p)(XV);
-               if (0 === MV || (0, IF.u)(XV) !== iV) continue;
-               const LV = 1 << (1 ^ KV),
-                 jV = MV === dF.m ? (0, IF.q)(XV) : (0, dF.B)(MV, 0),
-                 RV = MV === dF.m || void 0 === (0, IF.D)(XV) || 0 !== ((0, IF.i)(XV) & LV),
-                 eV = MV !== dF.m || 0 !== (lV & 1 << KV);
-               jV & LV && RV && eV && (fV |= 1 << KV)
-             }
-             return fV
-           }(VV, GV, FV, kV, fV, IV),
+         const Gi = void 0 === (0, SU.C)(Ri),
+           Ii = (0, SU.m)(Ri),
+           vi = 0 === Ii ? 0 : Ii === PU.m ? (0, SU.p)(Ri) : (0, PU.E)(Ii, 0),
+           Si = Wi && void 0 !== mi && !Gi ? function(ii, ui, Ui, ei, Ri, Wi, mi, li) {
+             const Gi = (0, SU.w)(Ri),
+               Ii = void 0 === Gi ? 0 : (0, PU.E)(Gi, 0);
+             if (0 === Ii || (mi & Ii) !== Ii || void 0 !== QU(li, ui, Ui, ei)) return 0;
+             const vi = XU(((ui, Ui, ei) => {
+               var Ri, Wi;
+               return null !== (Ri = null === (Wi = QU(li, ui, Ui, ei)) || void 0 === Wi ? void 0 : Wi.fromBlock) && void 0 !== Ri ? Ri : ii(ui, Ui, ei)
+             }), ui, Ui, ei, Wi, mi);
+             return (vi & Ii) === Ii ? vi & ~mi : 0
+           }(ii, ui, Ui, ei, Ri, li, vi, mi) : 0,
+           Pi = XU(ii, ui, Ui, ei, li, vi) & ~Si,
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1578-L1579` → after: `L1601-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1601-L1602) · [Before (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1578-L1579)

```diff
-           } = (0, dF.O)((0, IF.y)(iV), dV, function(VV) {
-             return (0, IF.p)(VV) === dF.m ? (0, IF.q)(VV) : 0
+           } = (0, PU._)((0, SU.w)(Ri), Pi, function(ii) {
+             return (0, SU.m)(ii) === PU.m ? (0, SU.p)(ii) : 0
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1584-L1585` → after: `L1607-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1607-L1608) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1584-L1585)

```diff
-               const [KV, yV, IV] = yF.h[fV], dV = VV(GV + KV, FV + yV, kV + IV), XV = (0, IF.p)(dV);
-               0 !== XV && (0 === ((XV === dF.m ? (0, IF.q)(dV) : (0, dF.B)(XV, 0)) & 1 << (1 ^ fV)) && (lV |= 1 << fV))
+               const [li, Gi, Ii] = vU.j[mi], vi = ii(ui + li, Ui + Gi, ei + Ii), Si = (0, SU.m)(vi);
+               0 !== Si && (0 === ((Si === PU.m ? (0, SU.p)(vi) : (0, PU.E)(Si, 0)) & 1 << (1 ^ mi)) && (Wi |= 1 << mi))
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1589-L1590` → after: `L1612-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1612-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1612-L1615) · [Before (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1589-L1590)

```diff
-           jV = KV ? 0 : lV ? (0, IF.i)(iV) & dF.o : dF.o;
-         return XV === dF.m ? (0, IF.B)(fV, XV, MV | jV, LV) : (0, IF.B)(fV, XV, KV ? 0 : MV | jV)
+           Qi = Gi ? 0 : Wi ? (0, SU.g)(Ri) & PU.q : PU.q;
+         if (Di === PU.m) return (0, SU.A)(li, Di, Zi | Qi, Xi);
+         const zi = 0 !== Si && Di === (0, SU.w)(Ri) ? Zi & Pi : Zi;
+         return (0, SU.A)(li, Di, Gi ? 0 : zi | Qi)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1605` → after: `L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1630) · [Before (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1605)

```diff
-         const [yV, IV] = VF.b[KV.rot], dV = eF(VV(GV + yV, FV, kV + IV)), XV = !fV && null !== dV && dV.root === KV.root && dV.rot === KV.rot && !dV.hingeRight;
+         const [Gi, Ii] = UU.d[li.rot], vi = sU(ii(ui + Gi, Ui, ei + Ii)), Si = !mi && null !== vi && vi.root === li.root && vi.rot === li.rot && !vi.hingeRight;
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1616` → after: `L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1641) · [Before (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1616)

```diff
-         if (kV.handles(VV)) return null !== (GV = null === (FV = kV.placedBy) || void 0 === FV ? void 0 : FV.call(kV, VV)) && void 0 !== GV ? GV : null
+         if (ei.handles(ii)) return null !== (ui = null === (Ui = ei.placedBy) || void 0 === Ui ? void 0 : Ui.call(ei, ii)) && void 0 !== ui ? ui : null
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1644-L1646` → after: `L1669-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1669-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1669-L1671) · [Before (L1644-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1644-L1646)

```diff
-     var qF = FV(42632),
-       AF = FV(169),
-       TF = FV(53997);
+     var rU = Ui(42613),
+       kU = Ui(171),
+       jU = Ui(54297);
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1667` → after: `L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1692) · [Before (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1667)

```diff
-       pF = [...qF.b.blockRemoveActionRoots, ...oF, ...CG.h, "Board", "Code Block", "Custom Lobby Block"],
+       VU = [...rU.c.blockRemoveActionRoots, ...qU, ...fu.f, "Board", "Code Block", "Custom Lobby Block"],
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1674` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1699) · [Before (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1674)

```diff
-           GV = Math.max(...VV.map((VV => rV.l[VV].id))) + 1,
+           ui = Math.max(...ii.map((ii => ci.n[ii].id))) + 1,
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1694` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1719) · [Before (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1694)

```diff
-           } = rV.l[MV];
+           } = ci.n[Pi];
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1700` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1725) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1700)

```diff
-             kV[VV] = IV(`${GV.rootName}|rot${FV?GV.rot%4+1:GV.rot}|${GV.halfblockPlacement}|${jV.replace("Right","Left")}`)
+             ei[ii] = Ii(`${ui.rootName}|rot${Ui?ui.rot%4+1:ui.rot}|${ui.halfblockPlacement}|${Zi.replace("Right","Left")}`)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1702` → after: `L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1727) · [Before (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1702)

```diff
-           iV[VV] = LV ? 1 : 0, lV[VV] = yV || null !== GV.open || MV in TF.e || dV.has(GV.rootName) || void 0 !== tF(GV.rootName) ? 1 : 0;
+           Ri[ii] = Di ? 1 : 0, Wi[ii] = Gi || null !== ui.open || Pi in jU.d || vi.has(ui.rootName) || void 0 !== gU(ui.rootName) ? 1 : 0;
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1706` → after: `L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1731) · [Before (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1706)

```diff
-           fV[VV] = null !== GV.open || oF.includes(RV) || RV.includes("Bookshelf") || RV.includes("Mailbox") ? 1 : 0, KV[VV] = null !== (XV = wF(VV)) && void 0 !== XV ? XV : RV
+           mi[ii] = null !== ui.open || qU.includes(Xi) || Xi.includes("Bookshelf") || Xi.includes("Mailbox") ? 1 : 0, li[ii] = null !== (Si = TU(ii)) && void 0 !== Si ? Si : Xi
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1720` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1745) · [Before (L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1720)

```diff
-       return Object.keys(rV.l).filter((VV => rV.l[VV].name === VV))
+       return Object.keys(ci.n).filter((ii => ci.n[ii].name === ii))
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1725` → after: `L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1750) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1725)

```diff
-       const FV = rV.l[VV],
+       const Ui = ci.n[ii],
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1730-L1735` → after: `L1755-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1755-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1755-L1760) · [Before (L1730-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1730-L1735)

```diff
-         lV = (0, IF.D)(FV.id);
-       if (0 !== (0, IF.e)(FV.id)) {
-         if (void 0 !== lV && lV !== FV.id) return CF(rV.l[lV].name)
-       } else if (void 0 !== lV || 0 !== (0, IF.p)(FV.id)) return kV;
-       const [, ...fV] = (null !== (GV = FV.rootMetaDesc) && void 0 !== GV ? GV : VV).split("|"), KV = fV.filter((VV => !("meta" === VV || aF.test(VV) || (0, JG.y)(FV) && /^[nesw]+$/.test(VV) || CG.h.includes(kV) && /^[lrud]+$/.test(VV) || AF.r.includes(kV) && /^(left|right)$/.tes … [truncated]
-       return [kV, ...KV].map((VV => "fenceGate" === FV.model && VV === `rot${iV}` ? "rot" + ((iV - 1) % 2 + 1) : VV)).join("|")
+         Wi = (0, SU.C)(Ui.id);
+       if (0 !== (0, SU.c)(Ui.id)) {
+         if (void 0 !== Wi && Wi !== Ui.id) return yU(ci.n[Wi].name)
+       } else if (void 0 !== Wi || 0 !== (0, SU.m)(Ui.id)) return ei;
+       const [, ...mi] = (null !== (ui = Ui.rootMetaDesc) && void 0 !== ui ? ui : ii).split("|"), li = mi.filter((ii => !("meta" === ii || HU.test(ii) || (0, yu.w)(Ui) && /^[nesw]+$/.test(ii) || fu.f.includes(ei) && /^[lrud]+$/.test(ii) || kU.s.includes(ei) && /^(left|right)$/.tes … [truncated]
+       return [ei, ...li].map((ii => "fenceGate" === Ui.model && ii === `rot${Ri}` ? "rot" + ((Ri - 1) % 2 + 1) : ii)).join("|")
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1755` → after: `L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1780) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1755)

```diff
-       return cF.get(rV.l[VV].meta.rootName)
+       return nU.get(ci.n[ii].meta.rootName)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1757-L1758` → after: `L1782-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1782-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1782-L1783) · [Before (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1757-L1758)

```diff
-     var rF = FV(65751),
-       ZF = FV(948);
+     var xU = Ui(65860),
+       aU = Ui(914);
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1764` → after: `L1789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1789) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1764)

```diff
-         const GV = ZF.h.UX;
+         const ui = aU.e.HS;
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1791` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1816) · [Before (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1791)

```diff
-     var vF = FV(65748);
+     var MU = Ui(65852);
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1816` → after: `L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1841) · [Before (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1816)

```diff
-         GV.set(fV, (null !== (FV = GV.get(fV)) && void 0 !== FV ? FV : 0) + 1)
+         ui.set(mi, (null !== (Ui = ui.get(mi)) && void 0 !== Ui ? Ui : 0) + 1)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1858` → after: `L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1883) · [Before (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1858)

```diff
-           const fV = null !== (GV = null === (FV = this.placing) || void 0 === FV ? void 0 : FV.rotation) && void 0 !== GV ? GV : 0,
+           const mi = null !== (ui = null === (Ui = this.placing) || void 0 === Ui ? void 0 : Ui.rotation) && void 0 !== ui ? ui : 0,
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1862` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1887) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1862)

```diff
-             yV = this.api.Yq(this.localPlayerId),
+             Gi = this.api.bY(this.localPlayerId),
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1888` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1913) · [Before (L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1888)

```diff
-             }(this.api, KV, yV, this.camera.forward)) && void 0 !== lV ? lV : this.cornerOnTarget(KV)) && void 0 !== kV ? kV : [Math.floor(yV[0]) + 2, Math.floor(yV[2])];
+             }(this.api, li, Gi, this.camera.forward)) && void 0 !== Wi ? Wi : this.cornerOnTarget(li)) && void 0 !== ei ? ei : [Math.floor(Gi[0]) + 2, Math.floor(Gi[2])];
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1943` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1968) · [Before (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1943)

```diff
-           VV.waiting || (VV.blocked ? this.wX({
+           ii.waiting || (ii.blocked ? this.dS({
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1978` → after: `L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2003) · [Before (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1978)

```diff
-         null !== VV && (null !== VV.sent && !VV.sent.timedOut && performance.now() - VV.sent.atMs > DG.b ? (VV.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(VV) || this.chunkWatch.changed() || this.view.settled !== zF(VV, this.view.blocked)) && this.update())
+         null !== ii && (null !== ii.sent && !ii.sent.timedOut && performance.now() - ii.sent.atMs > Eu.d ? (ii.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ii) || this.chunkWatch.changed() || this.view.settled !== ie(ii, this.view.blocked)) && this.update())
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2011` → after: `L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2036) · [Before (L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2011)

```diff
-         const [GV, FV, kV] = this.api.Yq(this.localPlayerId);
+         const [ui, Ui, ei] = this.api.bY(this.localPlayerId);
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2052` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2077) · [Before (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2052)

```diff
-         this.placing = null, this.meshes.dispose(), this.wX(null)
+         this.placing = null, this.meshes.dispose(), this.dS(null)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2073` → after: `L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2098) · [Before (L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2073)

```diff
-           fV ||= yV, KV += dV ? 1 : 0, yV || dV ? iV.add(VV, GV, kV, vF.i, vF.e) : iV.add(VV, GV, kV, uF(MV), sF, (0, rF.i)(MV))
+           mi ||= Gi, li += vi ? 1 : 0, Gi || vi ? Ri.add(ii, ui, ei, MU.g, MU.c) : Ri.add(ii, ui, ei, FU(Pi), LU, (0, xU.i)(Pi))
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2079` → after: `L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2104) · [Before (L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2079)

```diff
-         (null === yV || void 0 === yV ? void 0 : yV.id) === VV && yV.blocked === fV && yV.toClear === KV && yV.waiting === IV && yV.refusals === kV && yV.settled === dV || this.wX({
+         (null === Gi || void 0 === Gi ? void 0 : Gi.id) === ii && Gi.blocked === mi && Gi.toClear === li && Gi.waiting === Ii && Gi.refusals === ei && Gi.settled === vi || this.dS({
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2089` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2114) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2089)

```diff
-         this.view = VV, qV.i.wX(xF, VV, !0)
+         this.view = ii, Ti.h.dS(pU, ii, !0)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2107` → after: `L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2132) · [Before (L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2107)

```diff
-     var hF = FV(7008);
+     var Ue = Ui(7288);
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2159` → after: `L2184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2184) · [Before (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2159)

```diff
-       return null === (0, yV.f)(xF, GV.getView()) ? null : (0, JV.jsx)(Fk, {
+       return null === (0, Gi.i)(pU, ui.getView()) ? null : (0, Ni.jsx)(me, {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2168` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2193) · [Before (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2168)

```diff
-       (0, hF.e)(!0, !0, Vk);
+       (0, Ue.b)(!0, !0, Re);
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2213` → after: `L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2238) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2213)

```diff
-       return (0, BG.q)().some((VV => VV !== BG.e && VV !== Vk))
+       return (0, Vu.u)().some((ii => ii !== Vu.f && ii !== Re))
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2227` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2252) · [Before (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2227)

```diff
-       } = (0, dV.D)(), {
+       } = (0, vi.H)(), {
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2229` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2254) · [Before (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2229)

```diff
-       } = (0, KV.l)(["isTouchScreen"]), LV = (0, yV.f)(LG, GV.getGuide()), jV = (0, yV.f)(MG, GV.getPlot()), RV = (0, yV.f)(yG, kV.get()), eV = function(VV) {
+       } = (0, li.j)(["isTouchScreen"]), Di = (0, Gi.i)(Xu, ui.getGuide()), Zi = (0, Gi.i)(Zu, ui.getPlot()), Xi = (0, Gi.i)(vu, ei.get()), Qi = function(ii) {
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2232` → after: `L2257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2257) · [Before (L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2232)

```diff
-         } = (0, KV.l)(["loadingOverlayVisible"]), FV = (0, pG.k)(), kV = (0, mG.d)(), [iV, fV] = (0, lV.useState)(ik);
+         } = (0, li.j)(["loadingOverlayVisible"]), Ui = (0, ju.l)(), ei = (0, Hu.c)(), [Ri, mi] = (0, Wi.useState)(Ge);
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2238-L2239` → after: `L2263-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2263-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2263-L2264) · [Before (L2238-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2238-L2239)

```diff
-           const GV = (0, BG.o)(VV),
-             FV = (0, BG.k)(VV);
+           const ui = (0, Vu.r)(ii),
+             Ui = (0, Vu.n)(ii);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2244-L2245` → after: `L2269-L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2269-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2269-L2270) · [Before (L2244-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2244-L2245)

```diff
-         const IV = (0, yV.f)(xF, VV.getView()),
-           dV = "clientGame" === (0, aG.x)(FV);
+         const Ii = (0, Gi.i)(pU, ii.getView()),
+           vi = "clientGame" === (0, nu.w)(Ui);
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2256` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2281) · [Before (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2256)

```diff
-         return (0, yV.d)(jG, (() => {
+         return (0, Gi.h)(Qu, (() => {
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2289` → after: `L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2314) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2289)

```diff
-             key: (0, IV.n)(EV)
+             key: (0, Ii.m)(yi)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2298` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2323) · [Before (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2298)

```diff
-           target: MV ? cV : AV,
+           target: Pi ? ri : qi,
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2311-L2312` → after: `L2336-L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2336-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2336-L2337) · [Before (L2311-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2311-L2312)

```diff
-     var Kk = FV(65374),
-       yk = FV(65376);
+     var Se = Ui(65478),
+       Pe = Ui(65484);
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2325-L2327` → after: `L2350-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2350-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2350-L2352) · [Before (L2325-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2325-L2327)

```diff
-         if (null === FV) return void(0, Kk.f)(GV, !0);
-         const kV = (0, yk.e)(GV, VV, this.api.getPositionView(this.localPlayerId), FV, 1, 40);
-         null !== kV && (0, Kk.e)(GV, Math.round(100 * kV.x) / 100, Math.round(100 * kV.y) / 100)
+         if (null === Ui) return void(0, Se.c)(ui, !0);
+         const ei = (0, Pe.d)(ui, ii, this.api.getPositionView(this.localPlayerId), Ui, 1, 40);
+         null !== ei && (0, Se.b)(ui, Math.round(100 * ei.x) / 100, Math.round(100 * ei.y) / 100)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2330-L2332` → after: `L2355-L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2355-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2355-L2357) · [Before (L2330-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2330-L2332)

```diff
-     var dk = FV(1979),
-       Xk = FV(7017),
-       Mk = FV(1186);
+     var Ze = Ui(1939),
+       Xe = Ui(7291),
+       Qe = Ui(1148);
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2362` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2387) · [Before (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2362)

```diff
-       } = (0, dV.D)();
+       } = (0, vi.H)();
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2417` → after: `L2442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2442) · [Before (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2417)

```diff
-                   }), (0, JV.jsx)(dk.h, {
+                   }), (0, Ni.jsx)(Ze.j, {
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2439` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2464) · [Before (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2439)

```diff
-       } = (0, dV.D)();
+       } = (0, vi.H)();
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2442` → after: `L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2467) · [Before (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2442)

```diff
-         children: (0, JV.jsx)(dk.d, {
+         children: (0, Ni.jsx)(Ze.e, {
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2454` → after: `L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2479) · [Before (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2454)

```diff
-     var Yk = FV(5755);
+     var te = Ui(6043);
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2470` → after: `L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2495) · [Before (L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2470)

```diff
-       } = (0, dV.D)(), {
+       } = (0, vi.H)(), {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2473` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2498) · [Before (L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2473)

```diff
-       } = pV(GV.id), yV = KG(GV.id, 0).cells.length, IV = "locked" === GV.state, XV = FV ? dk.d : dk.h;
+       } = ki(ui.id), Gi = Iu(ui.id, 0).cells.length, Ii = "locked" === ui.state, Si = Ui ? Ze.e : Ze.j;
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2518` → after: `L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2543) · [Before (L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2518)

```diff
-             }), (0, JV.jsx)(dk.e, {
+             }), (0, Ni.jsx)(Ze.f, {
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2541` → after: `L2566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2566) · [Before (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2541)

```diff
-       return (0, Yk.e)(KV, kV), (0, JV.jsxs)("div", {
+       return (0, te.d)(li, ei), (0, Ni.jsxs)("div", {
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2554` → after: `L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2579) · [Before (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2554)

```diff
-     var qk = FV(2603);
+     var ge = Ui(2573);
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2557` → after: `L2582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2582) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2557)

```diff
-       return Math.cos((0, qk.k)(VV))
+       return Math.cos((0, ge.j)(ii))
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2561` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2586) · [Before (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2561)

```diff
-       return (0, qk.A)(Math.acos(AF.b.clamp(VV, -1, 1)))
+       return (0, ge.u)(Math.acos(kU.c.clamp(ii, -1, 1)))
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2566` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2591) · [Before (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2566)

```diff
-         fV = (0, qk.A)(iV / (FV * Math.abs(Math.sin((0, qk.k)(VV))))),
+         mi = (0, ge.u)(Ri / (Ui * Math.abs(Math.sin((0, ge.j)(ii))))),
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2568` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2593) · [Before (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2568)

```diff
-         yV = fV > 0 ? 3 * lV / fV : 1 / 0;
+         Gi = mi > 0 ? 3 * Wi / mi : 1 / 0;
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2587` → after: `L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2612) · [Before (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2587)

```diff
-     var ak = FV(4576);
+     var Ve = Ui(4800);
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2594` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2619) · [Before (L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2594)

```diff
-       VV.style.transform = `rotateY(${-GV}deg)`, VV.classList.add("Turning")
+       ii.style.transform = `rotateY(${-ui}deg)`, ii.classList.add("Turning")
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2603` → after: `L2628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2628) · [Before (L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2603)

```diff
-         return null === VV ? XV : (KV.current = null, VV.animation.cancel(), (GV = yV.current[VV.direction]).style.transform = "", GV.classList.remove("Turning"), null === VV.next ? XV : (iV(VV.next), VV.next));
+         return null === ii ? Si : (li.current = null, ii.animation.cancel(), (ui = Gi.current[ii.direction]).style.transform = "", ui.classList.remove("Turning"), null === ii.next ? Si : (Ri(ii.next), ii.next));
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2608` → after: `L2633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2633) · [Before (L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2608)

```diff
-           fV = GV === ("Forward" === VV) ? dV : 0;
+           mi = ui === ("Forward" === ii) ? vi : 0;
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2611` → after: `L2636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2636) · [Before (L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2611)

```diff
-           transform: `rotateY(${-lV}deg)`
+           transform: `rotateY(${-Wi}deg)`
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2613` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2638) · [Before (L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2613)

```diff
-           transform: `rotateY(${-fV}deg)`
+           transform: `rotateY(${-mi}deg)`
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2615` → after: `L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2640) · [Before (L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2615)

```diff
-           duration: (0, ak.e)() ? 0 : ck(lV, fV, iV.offsetWidth, dV, fV > lV ? -FV : FV),
+           duration: (0, Ve.e)() ? 0 : je(Wi, mi, Ri.offsetWidth, vi, mi > Wi ? -Ui : Ui),
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2621` → after: `L2646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2646) · [Before (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2621)

```diff
-           next: GV ? kV + ("Forward" === VV ? IV : -IV) : null
+           next: ui ? ei + ("Forward" === ii ? Ii : -Ii) : null
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2629` → after: `L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2654) · [Before (L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2629)

```diff
-         ("Forward" === GV ? FV + IV < VV : FV > 0) && RV(GV, !0, 0, FV)
+         ("Forward" === ui ? Ui + Ii < ii : Ui > 0) && Xi(ui, !0, 0, Ui)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2645` → after: `L2670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2670) · [Before (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2645)

```diff
-             return (VV < 0 ? FV : kV) ? AF.b.clampAbs(VV, GV) : Math.sign(VV) * GV * (1 - 1 / (.55 * Math.abs(VV) / GV + 1))
+             return (ii < 0 ? Ui : ei) ? kU.c.clampAbs(ii, ui) : Math.sign(ii) * ui * (1 - 1 / (.55 * Math.abs(ii) / ui + 1))
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2658` → after: `L2683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2683) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2658)

```diff
-             return ("Forward" === lV ? kV : iV) ? lV : null
+             return ("Forward" === Wi ? ei : Ri) ? Wi : null
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2675` → after: `L2700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2700) · [Before (L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2675)

```diff
-                 return (VV < 0 ? FV : kV) ? VV : Math.sign(VV) * GV * (1 / (1 - Math.min(Math.abs(VV) / GV, .99)) - 1) / .55
+                 return (ii < 0 ? Ui : ei) ? ii : Math.sign(ii) * ui * (1 / (1 - Math.min(Math.abs(ii) / ui, .99)) - 1) / .55
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2687` → after: `L2712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2712) · [Before (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2687)

```diff
-               direction: null !== (GV = null === iV || void 0 === iV ? void 0 : iV.direction) && void 0 !== GV ? GV : null,
+               direction: null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.direction) && void 0 !== ui ? ui : null,
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2700` → after: `L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2725) · [Before (L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2700)

```diff
-               return AF.b.clamp(Tk(iV / FV), 0, kV)
+               return kU.c.clamp(ke(Ri / Ui), 0, ei)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2735` → after: `L2760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2760) · [Before (L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2735)

```diff
-       } = (0, dV.D)(), KV = (0, yV.f)(CV, GV.getPages()), IV = (0, yV.f)(LG, FV.getGuide()), XV = KV.find((VV => VV.active)), LV = (jV = IV, RV = void 0 === XV ? null : XV.id, "active" === jV[0] && null === RV);
+       } = (0, vi.H)(), li = (0, Gi.i)(Ei, ui.getPages()), Ii = (0, Gi.i)(Xu, Ui.getGuide()), Si = li.find((ii => ii.active)), Di = (Zi = Ii, Xi = void 0 === Si ? null : Si.id, "active" === Zi[0] && null === Xi);
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2737` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2762) · [Before (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2737)

```diff
-       const eV = (0, Mk.g)(Ck),
+       const Qi = (0, Qe.n)(Ne),
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2748` → after: `L2773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2773) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2748)

```diff
-           return -1 !== GV ? GV : Math.max(0, VV.findIndex((VV => "open" === VV.state)))
+           return -1 !== ui ? ui : Math.max(0, ii.findIndex((ii => "open" === ii.state)))
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2752` → after: `L2777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2777) · [Before (L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2752)

```diff
-       }), [GV]), (0, wV.c)((VV => !LV && ("ArrowLeft" === VV.code || "ArrowRight" === VV.code) && !(0, oV.isTypingInInput)()), (VV => {
+       }), [ui]), (0, di.d)((ii => !Di && ("ArrowLeft" === ii.code || "ArrowRight" === ii.code) && !(0, si.isTypingInInput)()), (ii => {
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2764` → after: `L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2789) · [Before (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2764)

```diff
-         close: fV.o,
+         close: mi.m,
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2775` → after: `L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2800) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2775)

```diff
-           children: [(0, JV.jsx)(dk.g, {
+           children: [(0, Ni.jsx)(Ze.h, {
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2777` → after: `L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2802) · [Before (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2777)

```diff
-             onClick: fV.o
+             onClick: mi.m
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2823` → after: `L2848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2848) · [Before (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2823)

```diff
-       } = GV, IV = [GV.dir[0] / lV, GV.dir[1] / lV, GV.dir[2] / lV], dV = null === yV ? KV : Math.min(KV, function(VV, GV, FV) {
+       } = ui, Ii = [ui.dir[0] / Wi, ui.dir[1] / Wi, ui.dir[2] / Wi], vi = null === Gi ? li : Math.min(li, function(ii, ui, Ui) {
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2833` → after: `L2858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2858) · [Before (L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2833)

```diff
-           lV = iV(jV) ? KV : dV;
+           Wi = Ri(Zi) ? li : vi;
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2858` → after: `L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2883) · [Before (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2858)

```diff
-       return kV <= iV ? kV : 1 / 0
+       return ei <= Ri ? ei : 1 / 0
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2860-L2862` → after: `L2885-L2887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2885-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2885-L2887) · [Before (L2860-L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2860-L2862)

```diff
-     var uk = FV(42579),
-       rk = FV(65215),
-       Zk = FV(65217);
+     var oe = Ui(42545),
+       Fe = Ui(65265),
+       xe = Ui(65270);
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2869` → after: `L2894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2894) · [Before (L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2869)

```diff
-         if (!(0, uk.f)(VV, this.shown))
+         if (!(0, oe.g)(ii, this.shown))
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2878-L2879` → after: `L2903-L2904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2903-L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2903-L2904) · [Before (L2878-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2878-L2879)

```diff
-           const GV = [rk.f, rk.f, rk.f, 0, 0, 0];
-           this.meshes = [this.build([GV], rk.g, VV), this.build((0, rk.b)(), rk.o, VV)]
+           const ui = [Fe.e, Fe.e, Fe.e, 0, 0, 0];
+           this.meshes = [this.build([ui], Fe.f, ii), this.build((0, Fe.b)(), Fe.m, ii)]
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2883` → after: `L2908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2908) · [Before (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2883)

```diff
-         for (const GV of null !== (VV = this.meshes) && void 0 !== VV ? VV : []) {
+         for (const ui of null !== (ii = this.meshes) && void 0 !== ii ? ii : []) {
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2899-L2900` → after: `L2924-L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2924-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2924-L2925) · [Before (L2899-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2899-L2900)

```diff
-       const FV = ZF.h.yj / 2;
-       return VV[0] < GV[0] + FV && VV[0] + 1 > GV[0] - FV && VV[1] < GV[1] + ZF.h.Ij && VV[1] + 1 > GV[1] && VV[2] < GV[2] + FV && VV[2] + 1 > GV[2] - FV
+       const Ui = aU.e.cD / 2;
+       return ii[0] < ui[0] + Ui && ii[0] + 1 > ui[0] - Ui && ii[1] < ui[1] + aU.e.oD && ii[1] + 1 > ui[1] && ii[2] < ui[2] + Ui && ii[2] + 1 > ui[2] - Ui
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2921` → after: `L2946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2946) · [Before (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2921)

```diff
-         return this.playerCells.splice(0, 1 / 0, ...nk(GV)), this.next = this.pickFrom(null === VV ? [GV[0], GV[1] + 1, GV[2]] : (0, uk.e)(VV), (() => !1)), this.next
+         return this.playerCells.splice(0, 1 / 0, ...we(ui)), this.next = this.pickFrom(null === ii ? [ui[0], ui[1] + 1, ui[2]] : (0, oe.c)(ii), (() => !1)), this.next
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2925` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2950) · [Before (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2925)

```diff
-           kV = [FV[0], FV[1] + ZF.h.Ij * ZF.h.playerEyeToHeightRatio, FV[2]],
+           ei = [Ui[0], Ui[1] + aU.e.oD * aU.e.playerEyeToHeightRatio, Ui[2]],
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2954-L2955` → after: `L2979-L2980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2979-L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2979-L2980) · [Before (L2954-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2954-L2955)

```diff
-       const iV = ZF.h.yj / 2;
-       return [Math.floor(GV), Math.floor(FV), Math.floor(kV), Math.floor(GV - iV), Math.floor(GV + iV), Math.floor(FV + ZF.h.Ij), Math.floor(kV - iV), Math.floor(kV + iV)]
+       const Ri = aU.e.cD / 2;
+       return [Math.floor(ui), Math.floor(Ui), Math.floor(ei), Math.floor(ui - Ri), Math.floor(ui + Ri), Math.floor(Ui + aU.e.oD), Math.floor(ei - Ri), Math.floor(ei + Ri)]
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2975` → after: `L3000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3000) · [Before (L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2975)

```diff
-         null !== VV && KV.push([fV, (0, uk.e)(VV)]), this.tap = {
+         null !== ii && li.push([mi, (0, oe.c)(ii)]), this.tap = {
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2989-L2990` → after: `L3014-L3015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3014-L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3014-L3015) · [Before (L2989-L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2989-L2990)

```diff
-         const kV = (0, uk.e)(VV);
-         return (0, uk.f)(FV.next, VV) || FV.lines.some((VV => {
+         const ei = (0, oe.c)(ii);
+         return (0, oe.g)(Ui.next, ii) || Ui.lines.some((ii => {
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3014` → after: `L3039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3039) · [Before (L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3014)

```diff
-         const FV = this.pickNext((0, uk.e)(GV.from), (VV => (0, uk.f)(VV, GV.from)));
+         const Ui = this.pickNext((0, oe.c)(ui.from), (ii => (0, oe.g)(ii, ui.from)));
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3020` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3045) · [Before (L3020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3020)

```diff
-         if (null !== kV && VV < kV.endMs && (0, uk.f)(kV.to, FV)) return;
+         if (null !== ei && ii < ei.endMs && (0, oe.g)(ei.to, Ui)) return;
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3039` → after: `L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3064) · [Before (L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3039)

```diff
-         const GV = "active" === VV[0] ? `${VV[1]}|${VV[3]}|${VV[4]}|${VV[5]}|${VV[6]}` : "";
+         const ui = "active" === ii[0] ? `${ii[1]}|${ii[3]}|${ii[4]}|${ii[5]}|${ii[6]}` : "";
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3067` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3092) · [Before (L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3067)

```diff
-         for (let iV = 0; iV < VV.length; iV += 4) GV.add(`${VV[iV]},${VV[iV+1]},${VV[iV+2]}`);
+         for (let Ri = 0; Ri < ii.length; Ri += 4) ui.add(`${ii[Ri]},${ii[Ri+1]},${ii[Ri+2]}`);
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3073` → after: `L3098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3098) · [Before (L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3073)

```diff
-           const VV = `${kV[iV]},${kV[iV+1]},${kV[iV+2]}`;
+           const ii = `${ei[Ri]},${ei[Ri+1]},${ei[Ri+2]}`;
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3086-L3087` → after: `L3111-L3112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3111-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3111-L3112) · [Before (L3086-L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3086-L3087)

```diff
-           const [FV, IV, dV, XV] = [VV[yV], VV[yV + 1], VV[yV + 2], VV[yV + 3]], MV = this.api.getBlockId(FV, IV, dV), LV = `${FV},${IV},${dV}`, jV = UF(this.blockIds[XV], MV);
-           !jV && JF(MV) ? kV.add(FV, IV, dV, uF(GV[XV]), vF.l, (0, rF.i)(GV[XV])) : jV ? this.open.has(LV) && lV.push(this.filledCell(yV)) : kV.add(FV, IV, dV, vF.i, vF.e), jV || KV++, !jV && this.api.isBlockInLoadedChunk(FV, IV, dV) && (iV.add(LV), fV.push(FV, IV, dV, JF(MV) ? 0 … [truncated]
+           const [Ui, Ii, vi, Si] = [ii[Gi], ii[Gi + 1], ii[Gi + 2], ii[Gi + 3]], Pi = this.api.getBlockId(Ui, Ii, vi), Di = `${Ui},${Ii},${vi}`, Zi = KU(this.blockIds[Si], Pi);
+           !Zi && cU(Pi) ? ei.add(Ui, Ii, vi, FU(ui[Si]), MU.j, (0, xU.i)(ui[Si])) : Zi ? this.open.has(Di) && Wi.push(this.filledCell(Gi)) : ei.add(Ui, Ii, vi, MU.g, MU.c), Zi || li++, !Zi && this.api.isBlockInLoadedChunk(Ui, Ii, vi) && (Ri.add(Di), mi.push(Ui, Ii, vi, cU(Pi) ? 0 … [truncated]
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3092` → after: `L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3117) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3092)

```diff
-           JF(this.api.getBlockId(VV, GV, iV)) || kV.add(VV, GV, iV, vF.i, vF.e)
+           cU(this.api.getBlockId(ii, ui, Ri)) || ei.add(ii, ui, Ri, MU.g, MU.c)
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3119` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3144) · [Before (L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3119)

```diff
-         this.outline.show(null !== (VV = this.aimed) && void 0 !== VV ? VV : this.nextCell.Rj(this.lastFilled))
+         this.outline.show(null !== (ii = this.aimed) && void 0 !== ii ? ii : this.nextCell.wD(this.lastFilled))
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3125` → after: `L3150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3150) · [Before (L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3125)

```diff
-         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === FV ? null : FV.position), this.outline.show(null !== (GV = this.aimed) && void 0 !== GV ? GV : this.nextCell.get())
+         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Ui ? null : Ui.position), this.outline.show(null !== (ui = this.aimed) && void 0 !== ui ? ui : this.nextCell.get())
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3146` → after: `L3171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3171) · [Before (L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3146)

```diff
-           const KV = VV.uE(GV),
+           const li = ii.jK(ui),
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3184` → after: `L3209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3209) · [Before (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3184)

```diff
-         this.sent || KV.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
+         this.sent || li.c.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3187-L3188` → after: `L3212-L3213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3212-L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3212-L3213) · [Before (L3187-L3188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3187-L3188)

```diff
-     var bk = FV(3972),
-       hk = FV(65188);
+     var iR = Ui(3983),
+       uR = Ui(65245);
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3196-L3197` → after: `L3221-L3222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3221-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3221-L3222) · [Before (L3196-L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3196-L3197)

```diff
-         minLifeTime: .3 / hk.d,
-         maxLifeTime: .55 / hk.d,
+         minLifeTime: .3 / uR.c,
+         maxLifeTime: .55 / uR.c,
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3203` → after: `L3228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3228) · [Before (L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3203)

```diff
-         gravity: [0, -14 * hk.d * hk.d, 0],
+         gravity: [0, -14 * uR.c * uR.c, 0],
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3213` → after: `L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3238) · [Before (L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3213)

```diff
-         blendMode: bk.b.Standard
+         blendMode: iR.d.Standard
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3220-L3221` → after: `L3245-L3246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3245-L3246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3245-L3246) · [Before (L3220-L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3220-L3221)

```diff
-       minLifeTime: .5 / hk.d,
-       maxLifeTime: .9 / hk.d,
+       minLifeTime: .5 / uR.c,
+       maxLifeTime: .9 / uR.c,
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3227` → after: `L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3252) · [Before (L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3227)

```diff
-       gravity: [0, 2 * hk.d * hk.d, 0],
+       gravity: [0, 2 * uR.c * uR.c, 0],
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3236` → after: `L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3261) · [Before (L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3236)

```diff
-       blendMode: bk.b.OneOne
+       blendMode: iR.d.OneOne
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3245` → after: `L3270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3270) · [Before (L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3245)

```diff
-             const VV = `${iV},${lV},${fV}`;
+             const ii = `${Ri},${Wi},${mi}`;
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3287` → after: `L3312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3312) · [Before (L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3287)

```diff
-       const FV = (0, yV.f)(xF, GV.getView()),
+       const Ui = (0, Gi.i)(pU, ui.getView()),
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3290` → after: `L3315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3315) · [Before (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3290)

```diff
-         } = (0, dV.D)(),
+         } = (0, vi.H)(),
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3293` → after: `L3318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3318) · [Before (L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3293)

```diff
-         } = (0, KV.l)(["isTouchScreen"]),
+         } = (0, li.j)(["isTouchScreen"]),
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3297` → after: `L3322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3322) · [Before (L3297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3297)

```diff
-       if ((0, wV.c)((VV => XV && !VV.repeat && !(0, oV.isTypingInInput)() && !(0, LV.n)() && !iV), (VV => {
+       if ((0, di.d)((ii => Si && !ii.repeat && !(0, si.isTypingInInput)() && !(0, Di.q)() && !Ri), (ii => {
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3301` → after: `L3326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3326) · [Before (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3301)

```diff
-             return IV.y[Fi].includes(VV) ? GV.rotate : null
+             return Ii.x[WR].includes(ii) ? ui.rotate : null
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3306` → after: `L3331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3331) · [Before (L3306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3306)

```diff
-       return FV.blocked ? eV = "plotsGame:placementOffPlot" : FV.toClear > 0 ? eV = "plotsGame:placementClear" : "placeSpot" !== fV.hint && "placeBuild" !== fV.hint || (eV = null), (0, JV.jsx)(RV.f, {
+       return Ui.blocked ? Qi = "plotsGame:placementOffPlot" : Ui.toClear > 0 ? Qi = "plotsGame:placementClear" : "placeSpot" !== mi.hint && "placeBuild" !== mi.hint || (Qi = null), (0, Ni.jsx)(Xi.g, {
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3321` → after: `L3346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3346) · [Before (L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3321)

```diff
-             children: [(0, JV.jsxs)(dk.d, {
+             children: [(0, Ni.jsxs)(Ze.e, {
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3336` → after: `L3361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3361) · [Before (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3336)

```diff
-               children: (0, JV.jsxs)(dk.h, {
+               children: (0, Ni.jsxs)(Ze.j, {
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3350` → after: `L3375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3375) · [Before (L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3350)

```diff
-       return (0, JV.jsx)(YV.e, {
+       return (0, Ni.jsx)(Yi.c, {
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3357-L3360` → after: `L3382-L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3382-L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3382-L3385) · [Before (L3357-L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3357-L3360)

```diff
-     var yi = FV(4254),
-       Ii = FV(6669),
-       di = FV(2696),
-       Xi = FV(1628);
+     var SR = Ui(4460),
+       PR = Ui(6929),
+       DR = Ui(2659),
+       ZR = Ui(1537);
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3371` → after: `L3396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3396) · [Before (L3371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3371)

```diff
-       const FV = (0, yV.f)(MG, GV.getPlot()),
+       const Ui = (0, Gi.i)(Zu, ui.getPlot()),
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3373` → after: `L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3398) · [Before (L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3373)

```diff
-         fV = (0, Ii.F)(kV);
+         mi = (0, PR.J)(ei);
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3387` → after: `L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3412) · [Before (L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3387)

```diff
-         }, `${KV},${IV}`)
+         }, `${li},${Ii}`)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3403` → after: `L3428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3428) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3403)

```diff
-       } = (0, dV.D)(), XV = (0, di.i)("hiddenPlayerNames"), LV = (0, di.i)("players"), jV = null === fV ? null : null !== (GV = null === (FV = LV.byId[fV]) || void 0 === FV ? void 0 : FV.cosmetics) && void 0 !== GV ? GV : null, RV = IV("plotsGame:plotBannerCoords", {
+       } = (0, vi.H)(), Si = (0, DR.j)("hiddenPlayerNames"), Di = (0, DR.j)("players"), Zi = null === mi ? null : null !== (ui = null === (Ui = Di.byId[mi]) || void 0 === Ui ? void 0 : Ui.cosmetics) && void 0 !== ui ? ui : null, Xi = Ii("plotsGame:plotBannerCoords", {
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3418` → after: `L3443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3443) · [Before (L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3418)

```diff
-           children: [null !== jV && (0, JV.jsx)(yi.d, {
+           children: [null !== Zi && (0, Ni.jsx)(SR.b, {
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3428` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3453) · [Before (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3428)

```diff
-               name: (0, Xi.g)(lV, XV)
+               name: (0, ZR.i)(Wi, Si)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3456` → after: `L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3481) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3456)

```diff
-           IV = new sk(VV, iV, yV, GV), dV = new NF(VV, iV), XV = new UV(VV, dV), MV = new Ik(VV, iV, IV.nextCell), LV = new zk(VV), jV.push((0, fV.Q)((0, lV.createElement)(fk, {
+           Ii = new pe(ii, Ri, Gi, ui), vi = new CU(ii, Ri), Si = new fi(ii, vi), Pi = new De(ii, Ri, Ii.nextCell), Di = new Ce(ii), Zi.push((0, mi.J)((0, Wi.createElement)(ve, {
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3477-L3478` → after: `L3502-L3503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3502-L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3502-L3503) · [Before (L3477-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3477-L3478)

```diff
-         PX: () => {
-           LV.PX(), IV.PX(), dV.PX(), XV.PX()
+         xS: () => {
+           Di.xS(), Ii.xS(), vi.xS(), Si.xS()
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3499-L3500` → after: `L3524-L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3524-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3524-L3525) · [Before (L3499-L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3499-L3500)

```diff
-             IV.WX(VV), dV.WX(VV)
-           } else "plotsJournal" === VV ? XV.WX(GV) : "plotsJournalOpen" === VV ? XV.openFromServer(GV) : "plotsPreviewEnd" === VV ? dV.endFromServer() : "plotsGuide" === VV ? KV.receiveGuide(GV) : "plotsGuideDone" === VV && KV.receiveGuideDone()
+             Ii.oS(ii), vi.oS(ii)
+           } else "plotsJournal" === ii ? Si.oS(ui) : "plotsJournalOpen" === ii ? Si.openFromServer(ui) : "plotsPreviewEnd" === ii ? vi.endFromServer() : "plotsGuide" === ii ? li.receiveGuide(ui) : "plotsGuideDone" === ii && li.receiveGuideDone()
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3505` → after: `L3530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3530) · [Before (L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3505)

```diff
-   65188: (VV, GV, FV) => {
+   65245: (ii, ui, Ui) => {
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3507-L3509` → after: `L3532-L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3532-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3532-L3534) · [Before (L3507-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3507-L3509)

```diff
-       d: () => kV,
-       h: () => KV,
-       j: () => iV
+       c: () => ei,
+       e: () => li,
+       f: () => Ri
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3554` → after: `L3579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3579) · [Before (L3554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3554)

```diff
-         const lV = null !== (kV = this.particles) && void 0 !== kV ? kV : this.make(VV, GV, FV);
+         const Wi = null !== (ei = this.particles) && void 0 !== ei ? ei : this.make(ii, ui, Ui);
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3562` → after: `L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3587) · [Before (L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3562)

```diff
-             texture: null !== (FV = VV.texture) && void 0 !== FV ? FV : VV.soft ? lV : "square_particle",
+             texture: null !== (Ui = ii.texture) && void 0 !== Ui ? Ui : ii.soft ? Wi : "square_particle",
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3607` → after: `L3632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3632) · [Before (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3607)

```diff
-   42809: (VV, GV, FV) => {
+   42811: (ii, ui, Ui) => {
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3610-L3611` → after: `L3635-L3636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3635-L3636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3635-L3636) · [Before (L3610-L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3610-L3611)

```diff
-       g: () => KV,
-       i: () => yV
+       f: () => li,
+       g: () => Gi
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3622` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3647) · [Before (L3622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3622)

```diff
-       return kV.set(VV, (null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : 0) + 1), lV(), () => {
+       return ei.set(ii, (null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : 0) + 1), Wi(), () => {
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3636` → after: `L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3661) · [Before (L3636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3636)

```diff
-   39031: (VV, GV, FV) => {
+   39066: (ii, ui, Ui) => {
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3638-L3639` → after: `L3663-L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3663-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3663-L3664) · [Before (L3638-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3638-L3639)

```diff
-       D: () => TV,
-       F: () => JV,
+       C: () => yi,
+       G: () => Ki,
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3641-L3643` → after: `L3666-L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3666-L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3666-L3667) · [Before (L3641-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3641-L3643)

```diff
-       L: () => uV,
-       O: () => UV,
-       Q: () => rV,
+       K: () => ci,
+       c: () => Gi,
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3646-L3648` → after: `L3671-L3673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3671-L3673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3671-L3673) · [Before (L3646-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3646-L3648)

```diff
-       m: () => KV,
-       n: () => CV,
-       r: () => cV,
+       l: () => ri,
+       o: () => ti,
+       s: () => Hi,
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3653` → after: `L3678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3678) · [Before (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3653)

```diff
-     var kV = FV(36);
+     var ei = Ui(45);
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3688` → after: `L3713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3713) · [Before (L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3688)

```diff
-         const VV = kV.j.getItem(IV);
+         const ii = ei.i.getItem(Ii);
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3695` → after: `L3720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3720) · [Before (L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3695)

```diff
-           ..."object" === typeof VV && null !== VV ? VV : {}
+           ..."object" === typeof ii && null !== ii ? ii : {}
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3706` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3731) · [Before (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3706)

```diff
-       }, kV.j.setItem(IV, MV))
+       }, ei.i.setItem(Ii, Pi))
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3710` → after: `L3735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3735) · [Before (L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3710)

```diff
-       return "docsOverview" === VV ? lV : "aiHelperOverview" === VV ? fV : LV ? iV[LV] : []
+       return "docsOverview" === ii ? Wi : "aiHelperOverview" === ii ? mi : Di ? Ri[Di] : []
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3724` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3749) · [Before (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3724)

```diff
-           return eV ? eV.name === VV : "welcome" === VV
+           return Qi ? Qi.name === ii : "welcome" === ii
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3733` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3758) · [Before (L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3733)

```diff
-       return null !== (GV = tV(VV).find((GV => TV(VV, GV)))) && void 0 !== GV ? GV : null
+       return null !== (ui = ti(ii).find((ui => gi(ii, ui)))) && void 0 !== ui ? ui : null
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3785` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3810) · [Before (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3785)

```diff
-       const FV = GV ? VV : LV === VV ? null : LV;
+       const Ui = ui ? ii : Di === ii ? null : Di;
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3799` → after: `L3824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3824) · [Before (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3799)

```diff
-   65751: (VV, GV, FV) => {
+   65860: (ii, ui, Ui) => {
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3804-L3806` → after: `L3829-L3831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3829-L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3829-L3831) · [Before (L3804-L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3804-L3806)

```diff
-     var kV = FV(9799),
-       iV = FV(9829),
-       lV = FV(9845);
+     var ei = Ui(10003),
+       Ri = Ui(10028),
+       Wi = Ui(10042);
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3808` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3833) · [Before (L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3808)

```diff
-       KV = (0, iV.e)([
+       li = (0, Ri.d)([
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3811` → after: `L3836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3836) · [Before (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3811)

```diff
-       yV = (0, iV.e)([
+       Gi = (0, Ri.d)([
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3814` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3839) · [Before (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3814)

```diff
-       IV = (0, iV.e)([
+       Ii = (0, Ri.d)([
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3817` → after: `L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3842) · [Before (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3817)

```diff
-       dV = [0, 1, 2, 3].map((VV => (0, iV.e)((0, iV.n)([
+       vi = [0, 1, 2, 3].map((ii => (0, Ri.d)((0, Ri.n)([
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3823` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3848) · [Before (L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3823)

```diff
-         fW: GV,
+         dF: ui,
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3827-L3828` → after: `L3852-L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3852-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3852-L3853) · [Before (L3827-L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3827-L3828)

```diff
-       } = kV.l[VV];
-       return void 0 !== GV ? GV : "CentreCross" === FV ? KV : null !== iV && void 0 !== iV && iV.startsWith("torch") ? XV.halfblockPlacement === lV.e.side ? dV[XV.rot - 1] : XV.halfblockPlacement === lV.e.top ? IV : yV : fV
+       } = ei.n[ii];
+       return void 0 !== ui ? ui : "CentreCross" === Ui ? li : null !== Ri && void 0 !== Ri && Ri.startsWith("torch") ? Si.halfblockPlacement === Wi.b.side ? vi[Si.rot - 1] : Si.halfblockPlacement === Wi.b.top ? Ii : Gi : mi
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3831` → after: `L3856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3856) · [Before (L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3831)

```diff
-   65208: (VV, GV, FV) => {
+   65258: (ii, ui, Ui) => {
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3833-L3834` → after: `L3858-L3859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3858-L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3858-L3859) · [Before (L3833-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3833-L3834)

```diff
-       c: () => yV,
-       d: () => KV
+       e: () => Gi,
+       h: () => li
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3836-L3838` → after: `L3861-L3863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3861-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3861-L3863) · [Before (L3836-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3836-L3838)

```diff
-     var kV = FV(9799),
-       iV = FV(9853),
-       lV = FV(9855);
+     var ei = Ui(10003),
+       Ri = Ui(10045),
+       Wi = Ui(10052);
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3848-L3849` → after: `L3873-L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3873-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3873-L3874) · [Before (L3848-L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3848-L3849)

```diff
-       const GV = kV.l[VV];
-       return !!GV && VV !== kV.c && !GV.model && !GV.gM && !1 !== GV.solid && !GV.fW
+       const ui = ei.n[ii];
+       return !!ui && ii !== ei.e && !ui.model && !ui.lP && !1 !== ui.solid && !ui.dF
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3856` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3881) · [Before (L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3856)

```diff
-         const GV = kV.l[VV];
+         const ui = ei.n[ii];
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3860` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3885) · [Before (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3860)

```diff
-         return this.handles(VV) || KV(VV) || (0, lV.o)(kV.l[VV])
+         return this.handles(ii) || li(ii) || (0, Wi.l)(ei.n[ii])
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3863` → after: `L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3888) · [Before (L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3863)

```diff
-         let IV = this.handles(VV(GV, FV + 1, fV)) ? iV.j : 0;
+         let Ii = this.handles(ii(ui, Ui + 1, mi)) ? Ri.i : 0;
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3871-L3872` → after: `L3896-L3897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3896-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3896-L3897) · [Before (L3871-L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3871-L3872)

```diff
-             const FV = kV.l[VV];
-             return (0, lV.o)(FV) && (0, lV.i)(FV.meta.rot) === (0 !== iV.o[GV].dx)
+             const Ui = ei.n[ii];
+             return (0, Wi.l)(Ui) && (0, Wi.j)(Ui.meta.rot) === (0 !== Ri.o[ui].dx)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3874` → after: `L3899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3899) · [Before (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3874)

```diff
-         })), (0, kV.n)((0, iV.k)(kV.l[yV].meta.rootName, IV))
+         })), (0, ei.q)((0, Ri.l)(ei.n[Gi].meta.rootName, Ii))
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3878` → after: `L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3903) · [Before (L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3878)

```diff
-   42579: (VV, GV, FV) => {
+   42545: (ii, ui, Ui) => {
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3880` → after: `L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3905) · [Before (L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3880)

```diff
-       return null === VV || null === GV ? VV === GV : VV[0] === GV[0] && VV[1] === GV[1] && VV[2] === GV[2]
+       return null === ii || null === ui ? ii === ui : ii[0] === ui[0] && ii[1] === ui[1] && ii[2] === ui[2]
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3887-L3888` → after: `L3912-L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3912-L3913) · [Before (L3887-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3887-L3888)

```diff
-       e: () => iV,
-       f: () => kV
+       c: () => Ri,
+       g: () => ei
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3891` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3916) · [Before (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3891)

```diff
-   42640: (VV, GV, FV) => {
+   42620: (ii, ui, Ui) => {
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3908-L3911` → after: `L3933-L3936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3933-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3933-L3936) · [Before (L3908-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3908-L3911)

```diff
-       b: () => fV,
-       f: () => kV,
-       h: () => lV,
-       k: () => iV
+       e: () => mi,
+       i: () => ei,
+       l: () => Wi,
+       p: () => Ri
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3914` → after: `L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3939) · [Before (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3914)

```diff
-   42632: (VV, GV, FV) => {
+   42613: (ii, ui, Ui) => {
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3916` → after: `L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3941) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3916)

```diff
-       b: () => KV
+       c: () => li
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3918-L3919` → after: `L3943-L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3943-L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3943-L3944) · [Before (L3918-L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3918-L3919)

```diff
-     var kV = FV(42640),
-       iV = FV(9799);
+     var ei = Ui(42620),
+       Ri = Ui(10003);
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3928` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3953) · [Before (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3928)

```diff
-       for (const lV of Object.keys(iV.r))(0, kV.f)(lV) ? VV.push(lV) : (0, kV.k)(lV) && GV.push(lV), (0, kV.h)(lV) && FV.push(lV), (lV.includes(" Bed Head") || lV.includes(" Strongbed Head")) && fV.push(lV);
+       for (const Wi of Object.keys(Ri.u))(0, ei.i)(Wi) ? ii.push(Wi) : (0, ei.p)(Wi) && ui.push(Wi), (0, ei.l)(Wi) && Ui.push(Wi), (Wi.includes(" Bed Head") || Wi.includes(" Strongbed Head")) && mi.push(Wi);
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3956` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3981) · [Before (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3956)

```diff
-   65193: (VV, GV, FV) => {
+   65248: (ii, ui, Ui) => {
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3958-L3959` → after: `L3983-L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3983-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3983-L3984) · [Before (L3958-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3958-L3959)

```diff
-       B: () => YV,
-       D: () => dV,
+       A: () => Yi,
+       C: () => vi,
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3961-L3963` → after: `L3986-L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3986-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3986-L3989) · [Before (L3961-L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3961-L3963)

```diff
-       I: () => oV,
-       e: () => LV,
-       i: () => XV,
+       J: () => si,
+       c: () => Di,
+       g: () => Si,
+       j: () => Pi,
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3966-L3968` → after: `L3992-L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3992-L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3992-L3993) · [Before (L3966-L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3966-L3968)

```diff
-       q: () => eV,
-       u: () => RV,
-       y: () => gV
+       t: () => Xi,
+       w: () => zi
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3970-L3973` → after: `L3995-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3995-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3995-L3998) · [Before (L3970-L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3970-L3973)

```diff
-     var kV = FV(9799),
-       iV = FV(9886),
-       lV = FV(9895),
-       fV = FV(9904);
+     var ei = Ui(10003),
+       Ri = Ui(10103),
+       Wi = Ui(10108),
+       mi = Ui(10115);
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3977` → after: `L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4002) · [Before (L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3977)

```diff
-       return 64 * (VV - 1 + Number(VV === lV.m && void 0 !== FV && (0, lV.V)(GV, FV))) + GV
+       return 64 * (ii - 1 + Number(ii === Wi.m && void 0 !== Ui && (0, Wi.db)(ui, Ui))) + ui
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3983` → after: `L4008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4008) · [Before (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3983)

```diff
-       for (const iV of Object.keys(kV.l)) VV = Math.max(VV, kV.l[iV].id);
+       for (const Ri of Object.keys(ei.n)) ii = Math.max(ii, ei.n[Ri].id);
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3998-L3999` → after: `L4023-L4024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4023-L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4023-L4024) · [Before (L3998-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3998-L3999)

```diff
-           const XV = (0, kV.n)(KV);
-           GV.paneAxisOf[XV] = iV, GV.paneRootOf[XV] = VV, iV === lV.m && (GV.paneArmsOf[XV] = fV & lV.c), GV.paneSheetOf[XV] = null !== dV && void 0 !== dV ? dV : 0, GV.lookOf[XV] = FV, IV && (GV.rootOf[XV] = VV, GV.maskOf[XV] = fV, GV.joinableOf[XV] = iV === lV.m ? 0 : (0, lV.I) … [truncated]
+           const Si = (0, ei.q)(li);
+           ui.paneAxisOf[Si] = Ri, ui.paneRootOf[Si] = ii, Ri === Wi.m && (ui.paneArmsOf[Si] = mi & Wi.c), ui.paneSheetOf[Si] = null !== vi && void 0 !== vi ? vi : 0, ui.lookOf[Si] = Ui, Ii && (ui.rootOf[Si] = ii, ui.maskOf[Si] = mi, ui.joinableOf[Si] = Ri === Wi.m ? 0 : (0, Wi.K) … [truncated]
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4004-L4005` → after: `L4029-L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4029-L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4029-L4030) · [Before (L4004-L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4004-L4005)

```diff
-           const KV = (0, lV.K)(kV);
-           for (const yV of (0, lV.Y)(kV) ? [KV, (0, lV._)(KV)] : [(0, lV.F)(kV)]) FV(VV, GV, lV.m, kV, (0, lV.R)(iV, lV.m, kV, yV), fV, yV)
+           const li = (0, Wi.O)(ei);
+           for (const Gi of (0, Wi.hb)(ei) ? [li, (0, Wi.mb)(li)] : [(0, Wi.I)(ei)]) Ui(ii, ui, Wi.m, ei, (0, Wi.$)(Ri, Wi.m, ei, Gi), mi, Gi)
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4007-L4008` → after: `L4032-L4033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4032-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4032-L4033) · [Before (L4007-L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4007-L4008)

```diff
-       for (const fV of Object.keys(kV.l)) {
-         const VV = kV.l[fV];
+       for (const mi of Object.keys(ei.n)) {
+         const ii = ei.n[mi];
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4010` → after: `L4035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4035) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4010)

```diff
-           if ((0, iV.u)(fV, kV.l)) {
+           if ((0, Ri.t)(mi, ei.n)) {
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4012-L4014` → after: `L4037-L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4037-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4037-L4039) · [Before (L4012-L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4012-L4014)

```diff
-             for (let FV = 0; FV <= iV.e; FV++) {
-               const lV = (0, kV.n)((0, iV.t)(fV, FV));
-               KV.push(lV), GV.rootOf[lV] = VV.id, GV.maskOf[lV] = FV, GV.joinableOf[lV] = iV.e, lV !== VV.id && 0 !== FV && (GV.lookOf[lV] = VV.id)
+             for (let Ui = 0; Ui <= Ri.b; Ui++) {
+               const Wi = (0, ei.q)((0, Ri.s)(mi, Ui));
+               li.push(Wi), ui.rootOf[Wi] = ii.id, ui.maskOf[Wi] = Ui, ui.joinableOf[Wi] = Ri.b, Wi !== ii.id && 0 !== Ui && (ui.lookOf[Wi] = ii.id)
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4017` → after: `L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4042) · [Before (L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4017)

```diff
-             const yV = (0, kV.n)((0, lV.N)(fV), !0);
+             const Gi = (0, ei.q)((0, Wi.W)(mi), !0);
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4019-L4020` → after: `L4044-L4045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4044-L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4044-L4045) · [Before (L4019-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4019-L4020)

```diff
-               for (const GV of [lV.i, lV.f])
-                 for (const kV of (0, lV.M)(GV)) FV(yV, VV.id, GV, kV, (0, lV.R)((0, lV.N)(fV), GV, kV), !0, GV);
+               for (const ui of [Wi.h, Wi.g])
+                 for (const ei of (0, Wi.S)(ui)) Ui(Gi, ii.id, ui, ei, (0, Wi.$)((0, Wi.W)(mi), ui, ei), !0, ui);
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4022` → after: `L4047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4047) · [Before (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4022)

```diff
-                 for (const FV of lV.s) IV(yV, VV.id, GV | FV, (0, lV.N)(fV), !0)
+                 for (const Ui of Wi.r) Ii(Gi, ii.id, ui | Ui, (0, Wi.W)(mi), !0)
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4024-L4026` → after: `L4049-L4051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4049-L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4049-L4051) · [Before (L4024-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4024-L4026)

```diff
-           } else if ((0, lV.Z)(fV)) {
-           const GV = (0, lV.N)(fV),
-             iV = (0, kV.n)(GV, !0);
+           } else if ((0, Wi.jb)(mi)) {
+           const ui = (0, Wi.W)(mi),
+             Ri = (0, ei.q)(ui, !0);
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4028` → after: `L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4053) · [Before (L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4028)

```diff
-             for (const kV of [lV.i, lV.f]) FV(iV, VV.id, kV, 0, (0, lV.ab)(GV, kV), !1, kV);
+             for (const ei of [Wi.h, Wi.g]) Ui(Ri, ii.id, ei, 0, (0, Wi.pb)(ui, ei), !1, ei);
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4033` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4058) · [Before (L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4033)

```diff
-       for (const lV of Object.keys(kV.l)) {
+       for (const Wi of Object.keys(ei.n)) {
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4035-L4037` → after: `L4060-L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4060-L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4060-L4062) · [Before (L4035-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4035-L4037)

```diff
-         const VV = kV.l[lV];
-         if (!Number.isNaN(Number(lV)) || !0 !== VV.connectedTexture || !((0, fV.v)(lV) in kV.l)) continue;
-         const FV = (0, fV.p)(null !== (dV = VV.texturePerSide) && void 0 !== dV ? dV : []),
+         const ii = ei.n[Wi];
+         if (!Number.isNaN(Number(Wi)) || !0 !== ii.connectedTexture || !((0, mi.u)(Wi) in ei.n)) continue;
+         const Ui = (0, mi.r)(null !== (vi = ii.texturePerSide) && void 0 !== vi ? vi : []),
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4040-L4042` → after: `L4065-L4067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4065-L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4065-L4067) · [Before (L4040-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4040-L4042)

```diff
-           const IV = (0, fV.s)(FV, yV),
-             dV = (0, kV.n)((0, fV.y)(lV, IV, FV));
-           KV[IV] = dV, GV.rootOf[dV] = VV.id, GV.maskOf[dV] = IV, GV.joinableOf[dV] = iV.e & ~FV, GV.fixedOf[dV] = FV
+           const Ii = (0, mi.t)(Ui, Gi),
+             vi = (0, ei.q)((0, mi.v)(Wi, Ii, Ui));
+           li[Ii] = vi, ui.rootOf[vi] = ii.id, ui.maskOf[vi] = Ii, ui.joinableOf[vi] = Ri.b & ~Ui, ui.fixedOf[vi] = Ui
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4055` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4080) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4055)

```diff
-       return null !== (GV = IV().maskOf[VV]) && void 0 !== GV ? GV : -1
+       return null !== (ui = Ii().maskOf[ii]) && void 0 !== ui ? ui : -1
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4060` → after: `L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4085) · [Before (L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4060)

```diff
-       return null !== (GV = IV().joinableOf[VV]) && void 0 !== GV ? GV : 0
+       return null !== (ui = Ii().joinableOf[ii]) && void 0 !== ui ? ui : 0
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4065` → after: `L4090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4090) · [Before (L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4065)

```diff
-       return null !== (GV = IV().fixedOf[VV]) && void 0 !== GV ? GV : 0
+       return null !== (ui = Ii().fixedOf[ii]) && void 0 !== ui ? ui : 0
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4070` → after: `L4095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4095) · [Before (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4070)

```diff
-       return null !== (GV = IV().paneAxisOf[VV]) && void 0 !== GV ? GV : 0
+       return null !== (ui = Ii().paneAxisOf[ii]) && void 0 !== ui ? ui : 0
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4079` → after: `L4104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4104) · [Before (L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4079)

```diff
-       return null !== (GV = IV().paneArmsOf[VV]) && void 0 !== GV ? GV : 0
+       return null !== (ui = Ii().paneArmsOf[ii]) && void 0 !== ui ? ui : 0
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4088-L4090` → after: `L4113-L4115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4113-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4113-L4115) · [Before (L4088-L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4088-L4090)

```diff
-       if (GV === lV.m && (0, lV.Y)(FV) && void 0 === kV) throw new Error(`The L of ${VV} with joins ${FV} needs its sheet`);
-       const fV = 0 === (FV & ~(GV === lV.m ? 63 : (0, lV.I)(GV))) ? null === (iV = IV().paneVariants.get(VV)) || void 0 === iV ? void 0 : iV[yV(GV, FV, kV)] : void 0;
-       if (void 0 === fV) throw new Error(`No glass pane variant of ${VV} across ${GV} with joins ${FV}`);
+       if (ui === Wi.m && (0, Wi.hb)(Ui) && void 0 === ei) throw new Error(`The L of ${ii} with joins ${Ui} needs its sheet`);
+       const mi = 0 === (Ui & ~(ui === Wi.m ? 63 : (0, Wi.K)(ui))) ? null === (Ri = Ii().paneVariants.get(ii)) || void 0 === Ri ? void 0 : Ri[Gi(ui, Ui, ei)] : void 0;
+       if (void 0 === mi) throw new Error(`No glass pane variant of ${ii} across ${ui} with joins ${Ui}`);
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4097` → after: `L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4122) · [Before (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4097)

```diff
-       if (void 0 === FV) throw new Error(`${VV} is no connected glass`);
+       if (void 0 === Ui) throw new Error(`${ii} is no connected glass`);
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4101` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4126) · [Before (L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4101)

```diff
-         if (void 0 === kV) throw new Error(`No connected glass variant of ${VV} with joins ${GV}`);
+         if (void 0 === ei) throw new Error(`No connected glass variant of ${ii} with joins ${ui}`);
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4112` → after: `L4137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4137) · [Before (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4112)

```diff
-   65695: VV => {
+   65793: ii => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b2f444112d0767c3e18190fd2aa0e71217a31037766c6a8297f4169f39b1381c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b2f444112d0767c3e18190fd2aa0e71217a31037766c6a8297f4169f39b1381cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b2f444112d0767c3e18190fd2aa0e71217a31037766c6a8297f4169f39b1381c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js#L4)

```diff
-   65831: (VV, GV, FV) => {
+   65948: (ii, ui, Ui) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (234 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L4)

```diff
-   42367: (VV, GV, FV) => {
+   42352: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L6-L7)

```diff
-       e: () => eV,
-       f: () => YV,
+       c: () => Qi,
+       g: () => Yi,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L9-L12) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L9-L12)

```diff
-       m: () => oV,
-       o: () => MV,
-       q: () => wV,
-       t: () => gV
+       l: () => si,
+       p: () => Pi,
+       t: () => di,
+       w: () => zi
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L14-L22) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L14-L22)

```diff
-     var kV = FV(39246),
-       iV = FV(4327),
-       lV = FV(4334),
-       fV = FV(12809),
-       KV = FV(1966),
-       yV = FV(6679),
-       IV = FV(76),
-       dV = FV(89),
-       XV = FV(1444);
+     var ei = Ui(39285),
+       Ri = Ui(4573),
+       Wi = Ui(4575),
+       mi = Ui(13175),
+       li = Ui(1928),
+       Gi = Ui(6951),
+       Ii = Ui(80),
+       vi = Ui(96),
+       Si = Ui(1366);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L26-L27)

```diff
-       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
-         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
+       return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
+         children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L36-L37)

```diff
-       (0, KV.f)(iV.d, (0, iV.A)());
-       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
+       (0, li.i)(Ri.e, (0, Ri.u)());
+       const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L41)

```diff
-       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
+       }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L51)

```diff
-       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
+       return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L61)

```diff
-         id: `clientGameHud-${GV}`,
+         id: `clientGameHud-${ui}`,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L69)

```diff
-       return (0, yV.f)(RV(VV))
+       return (0, Gi.g)(Xi(ii))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L80)

```diff
-     const wV = new yV.b;
+     const di = new Gi.c;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L83)

```diff
-       const VV = (0, yV.f)(wV);
+       const ii = (0, Gi.g)(di);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L87)

```diff
-           "--top-hud-floor": `${VV}px`
+           "--top-hud-floor": `${ii}px`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L95)

```diff
-   42164: (VV, GV, FV) => {
+   42267: (ii, ui, Ui) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L97-L98) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L97-L98)

```diff
-       b: () => aV,
-       f: () => TV,
+       d: () => ji,
+       e: () => gi,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L100-L101) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L100-L101)

```diff
-       h: () => qV,
-       j: () => AV
+       i: () => Ti,
+       k: () => qi
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L103-L104` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L103-L104) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L103-L104)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
+     var ei = Ui(80),
+       Ri = Ui(1320),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L106-L121` → after: `L106-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L106-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L106-L121) · [Before (L106-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L106-L121)

```diff
-       fV = FV(5036),
-       KV = FV(481),
-       yV = FV(4304),
-       IV = FV(6467),
-       dV = FV(27),
-       XV = FV(2674),
-       MV = FV(36),
-       LV = FV(2696),
-       jV = FV(21),
-       RV = FV(2612),
-       eV = FV(1909),
-       gV = FV(12964),
-       YV = FV(2636),
-       wV = FV(1565),
-       oV = FV(42171),
-       OV = FV(1444);
+       mi = Ui(5275),
+       li = Ui(476),
+       Gi = Ui(4538),
+       Ii = Ui(6760),
+       vi = Ui(31),
+       Si = Ui(2633),
+       Pi = Ui(45),
+       Di = Ui(2659),
+       Zi = Ui(22),
+       Xi = Ui(2586),
+       Qi = Ui(1859),
+       zi = Ui(13343),
+       Yi = Ui(2603),
+       di = Ui(1470),
+       si = Ui(42273),
+       Oi = Ui(1366);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L128)

```diff
-       } = (0, jV.l)(["loadingOverlayVisible", "menuStack"]), FV = (0, IV.c)();
+       } = (0, Zi.j)(["loadingOverlayVisible", "menuStack"]), Ui = (0, Ii.h)();
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L158-L160` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L158-L160) · [Before (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L158-L160)

```diff
-       } = (0, jV.l)(["isTouchScreen"]), GV = (0, eV.x)();
-       (0, fV.d)();
-       const FV = (0, yV.l)("showBasicMovementControls"),
+       } = (0, Zi.j)(["isTouchScreen"]), ui = (0, Qi.v)();
+       (0, mi.c)();
+       const Ui = (0, Gi.o)("showBasicMovementControls"),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L169)

```diff
-         IV("movement" === iV && (0, eV.k)() ? "padActions" : "done")
+         Ii("movement" === Ri && (0, Qi.l)() ? "padActions" : "done")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L171)

```diff
-       const gV = MV.j.getItem(KV.nc) > 2,
+       const zi = Pi.i.getItem(li.sc) > 2,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L175)

```diff
-       (0, oV.f)(!gV && !RV && YV, tV), (0, oV.f)(!gV && !RV && wV);
+       (0, si.d)(!zi && !Xi && Yi, ti), (0, si.d)(!zi && !Xi && di);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L178)

```diff
-         TV && !RV && dV.i.wX("controlsTutorialShown", "movement")
+         gi && !Xi && vi.h.dS("controlsTutorialShown", "movement")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L203)

```diff
-       const VV = (0, eV.x)();
+       const ii = (0, Qi.v)();
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L209)

```diff
-         }), VV && (0, OV.jsx)(RV.e, {
+         }), ii && (0, Oi.jsx)(Xi.c, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L214) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L214)

```diff
-             children: (0, OV.jsx)(RV.e, {
+             children: (0, Oi.jsx)(Xi.c, {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L219)

```diff
-             children: [(0, OV.jsx)(RV.e, {
+             children: [(0, Oi.jsx)(Xi.c, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L221)

```diff
-             }), (0, OV.jsx)(RV.e, {
+             }), (0, Oi.jsx)(Xi.c, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L223)

```diff
-             }), (0, OV.jsx)(RV.e, {
+             }), (0, Oi.jsx)(Xi.c, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L237)

```diff
-       } = (0, wV.D)(), kV = (0, yV.l)("useInventory");
+       } = (0, di.H)(), ei = (0, Gi.o)("useInventory");
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L268)

```diff
-         }), (0, OV.jsx)(RV.e, {
+         }), (0, Oi.jsx)(Xi.c, {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L280) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L280)

```diff
-       } = (0, jV.l)(["isTouchScreen"]), iV = (0, eV.x)(), lV = (0, YV.b)("OpenShop"), [fV, KV] = (0, kV.useState)(!1), IV = `SeenShopControls|${(0,LV.g)("connectedGame",(VV=>VV.gameNameWithVariation))}`, RV = () => (!(0, eV.k)() || null !== (0, gV.e)("OpenShop")) && !MV.j.getItem … [truncated]
+       } = (0, Zi.j)(["isTouchScreen"]), Ri = (0, Qi.v)(), Wi = (0, Yi.d)("OpenShop"), [mi, li] = (0, ei.useState)(!1), Ii = `SeenShopControls|${(0,Di.i)("connectedGame",(ii=>ii.gameNameWithVariation))}`, Xi = () => (!(0, Qi.l)() || null !== (0, zi.d)("OpenShop")) && !Pi.i.getItem … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L285)

```diff
-         const GV = dV.i.subscribe("showShopTutorial", (() => {
+         const ui = vi.h.subscribe("showShopTutorial", (() => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L289)

```diff
-           clearTimeout(VV), dV.i.unsubscribe(GV)
+           clearTimeout(ii), vi.h.unsubscribe(ui)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L293)

```diff
-       return (0, yV.h)("currencyAmounts", (VV => {
+       return (0, Gi.k)("currencyAmounts", (ii => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L296)

```diff
-           const kV = XV.b.get("shopInfo");
+           const ei = Si.e.get("shopInfo");
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L321)

```diff
-   42351: (VV, GV, FV) => {
+   42336: (ii, ui, Ui) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L325-L326` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L324-L325) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L325-L326)

```diff
-       g: () => wV,
-       k: () => gV,
+       i: () => Zi,
+       j: () => di,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L329` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L328-L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L329)

```diff
-       p: () => LV
+       s: () => Qi,
+       w: () => Di
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L331-L332` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L331-L332) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L331-L332)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
+     var ei = Ui(80),
+       Ri = Ui(1320),
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L334-L340` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L334-L340) · [Before (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L334-L340)

```diff
-       fV = FV(42346),
-       KV = FV(27),
-       yV = FV(4277),
-       IV = FV(1661),
-       dV = FV(6425),
-       XV = FV(42356),
-       MV = FV(1444);
+       mi = Ui(42334),
+       li = Ui(31),
+       Gi = Ui(4506),
+       Ii = Ui(1562),
+       vi = Ui(6713),
+       Si = Ui(42341),
+       Pi = Ui(1366);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L344-L345` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L344-L345) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L344-L345)

```diff
-       return (0, kV.useLayoutEffect)((() => (fV.m.set(VV, FV.current, GV), () => {
-         fV.m.set(VV, null)
+       return (0, ei.useLayoutEffect)((() => (mi.j.set(ii, Ui.current, ui), () => {
+         mi.j.set(ii, null)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L369)

```diff
-         return (0, kV.useEffect)((() => (KV.i.wX(dV.c), dV.m)), []), (0, MV.jsx)("div", {
+         return (0, ei.useEffect)((() => (li.h.dS(vi.d), vi.p)), []), (0, Pi.jsx)("div", {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L371)

```diff
-           className: lV()("TouchKeyHit", `TouchSlot${FV}`, IV, {
+           className: Wi()("TouchKeyHit", `TouchSlot${Ui}`, Ii, {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L390)

```diff
-         GV.current && (GV.current = !1, (0, yV.y)(VV, !1, {
+         ui.current && (ui.current = !1, (0, Gi.t)(ii, !1, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L399)

```diff
-         (0, IV.i)(FV.currentTarget, GV), VV(GV, FV.nativeEvent)
+         (0, Ii.g)(Ui.currentTarget, ui), ii(ui, Ui.nativeEvent)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L413) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L413)

```diff
-           GV && FV.current && (0, yV.y)(VV, !1, kV), FV.current = GV, (0, yV.y)(VV, GV, kV)
+           ui && Ui.current && (0, Gi.t)(ii, !1, ei), Ui.current = ui, (0, Gi.t)(ii, ui, ei)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L416)

```diff
-           FV.current && (iV.current && (0, IV.i)(iV.current, !1), lV(!1, {
+           Ui.current && (Ri.current && (0, Ii.g)(Ri.current, !1), Wi(!1, {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L441)

```diff
-         }, `${VV.id}:${iV}`)
+         }, `${ii.id}:${Ri}`)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L445)

```diff
-   39246: (VV, GV, FV) => {
+   39285: (ii, ui, Ui) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L447)

```diff
-       b: () => lV
+       d: () => Wi
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L449-L450` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L449-L450) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L449-L450)

```diff
-     var kV = FV(7025),
-       iV = FV(7008);
+     var ei = Ui(7296),
+       Ri = Ui(7288);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L461` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L461) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L461)

```diff
-       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
+       return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L464)

```diff
-   42171: (VV, GV, FV) => {
+   42273: (ii, ui, Ui) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L466-L468` → after: `L466-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L466-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L466-L468) · [Before (L466-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L466-L468)

```diff
-       e: () => yV,
-       f: () => KV,
-       i: () => IV
+       c: () => Gi,
+       d: () => li,
+       h: () => Ii
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L470)

```diff
-     var kV = FV(76);
+     var ei = Ui(80);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L519) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L519)

```diff
-   42356: (VV, GV, FV) => {
+   42341: (ii, ui, Ui) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L523)

```diff
-     var kV = FV(76);
+     var ei = Ui(80);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L579)

```diff
-   42374: (VV, GV, FV) => {
+   42359: (ii, ui, Ui) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L583)

```diff
-       j: () => lV
+       h: () => Wi
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L585)

```diff
-     var kV = FV(76);
+     var ei = Ui(80);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L596` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L596) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L596)

```diff
-       return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
+       return `${Math.floor(ii/60)}:${String(ii%60).padStart(2,"0")}`
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L605)

```diff
-           FV((GV => (null === GV || void 0 === GV ? void 0 : GV.endsAt) === VV && GV.value === kV ? GV : {
+           Ui((ui => (null === ui || void 0 === ui ? void 0 : ui.endsAt) === ii && ui.value === ei ? ui : {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L624)

```diff
-   12964: (VV, GV, FV) => {
+   13343: (ii, ui, Ui) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L626-L628` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L626-L628) · [Before (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L626-L628)

```diff
-       e: () => fV,
-       g: () => yV,
-       k: () => KV
+       d: () => mi,
+       f: () => Gi,
+       g: () => li
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L630-L633` → after: `L630-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L630-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L630-L633) · [Before (L630-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L630-L633)

```diff
-     FV(27);
-     var kV = FV(2642),
-       iV = FV(1920),
-       lV = FV(1909);
+     Ui(31);
+     var ei = Ui(2612),
+       Ri = Ui(1881),
+       Wi = Ui(1859);
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L636)

```diff
-         return (0, lV.k)() && null !== (GV = null === (FV = (0, iV.f)()) || void 0 === FV ? void 0 : FV.getGlyphForNoaAction(VV)) && void 0 !== GV ? GV : null
+         return (0, Wi.l)() && null !== (ui = null === (Ui = (0, Ri.c)()) || void 0 === Ui ? void 0 : Ui.getGlyphForNoaAction(ii)) && void 0 !== ui ? ui : null
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L640) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L640)

```diff
-     lV.b, kV.e, kV.d
+     Wi.d, ei.f, ei.c
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L642)

```diff
-   12809: (VV, GV, FV) => {
+   13175: (ii, ui, Ui) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L644-L645` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L644-L645) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L644-L645)

```diff
-       d: () => lV,
-       h: () => iV
+       c: () => Wi,
+       g: () => Ri
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L662) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L662)

```diff
-   65840: (VV, GV, FV) => {
+   65953: (ii, ui, Ui) => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L667-L669` → after: `L667-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L667-L669) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L667-L669)

```diff
-     var iV = FV(76),
-       lV = FV(4327),
-       fV = FV(1414),
+     var Ri = Ui(80),
+       Wi = Ui(4573),
+       mi = Ui(1320),
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L671-L679` → after: `L671-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L671-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L671-L679) · [Before (L671-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L671-L679)

```diff
-       yV = FV(21),
-       IV = FV(1909),
-       dV = FV(36),
-       XV = FV(1565),
-       MV = FV(42164),
-       LV = FV(1966),
-       jV = FV(27);
-     var RV = FV(65848),
-       eV = FV(65851);
+       Gi = Ui(22),
+       Ii = Ui(1859),
+       vi = Ui(45),
+       Si = Ui(1470),
+       Pi = Ui(42267),
+       Di = Ui(1928),
+       Zi = Ui(31);
+     var Xi = Ui(65962),
+       Qi = Ui(65967);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L688)

```diff
-       return (0, eV.e)(GV, FV, {
+       return (0, Qi.c)(ui, Ui, {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L742)

```diff
-           IV >= 0 && lV - (null !== (XV = this.bannerAt[dV]) && void 0 !== XV ? XV : -1 / 0) >= 8e3 ? (this.bannerAt[dV] = lV, this.bannerSeq++, this.setBanner({
+           Ii >= 0 && Wi - (null !== (Si = this.bannerAt[vi]) && void 0 !== Si ? Si : -1 / 0) >= 8e3 ? (this.bannerAt[vi] = Wi, this.bannerSeq++, this.setBanner({
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L746) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L746)

```diff
-           })) : (null !== (MV = null === (LV = this.getBanner()) || void 0 === LV ? void 0 : LV.key) && void 0 !== MV ? MV : GV) !== GV && this.setBanner(null)
+           })) : (null !== (Pi = null === (Di = this.getBanner()) || void 0 === Di ? void 0 : Di.key) && void 0 !== Pi ? Pi : ui) !== ui && this.setBanner(null)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L755) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L755)

```diff
-         null === VV && null === this.banner || (this.banner = VV, jV.i.wX(OV, VV))
+         null === ii && null === this.banner || (this.banner = ii, Zi.h.dS(Oi, ii))
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L770` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L770) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L770)

```diff
-         hat: null !== (FV = VV.santaHintHat) && void 0 !== FV ? FV : null
+         hat: null !== (Ui = ii.santaHintHat) && void 0 !== Ui ? Ui : null
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L796)

```diff
-         this.shown = null, this.count = 0, this.fl = null, this.hideTimer = null
+         this.shown = null, this.count = 0, this.xW = null, this.hideTimer = null
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L799)

```diff
-         this.clearTimers(), this.fl = setTimeout((() => {
+         this.clearTimers(), this.xW = setTimeout((() => {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L801) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L801)

```diff
-           this.fl = null;
+           this.xW = null;
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L815-L816` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L815-L816) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L815-L816)

```diff
-           }(VV, null !== (GV = dV.j.getItem(pV)) && void 0 !== GV ? GV : 0);
-           "gifted" === VV && dV.j.setItem(pV, kV), this.showNow({
+           }(ii, null !== (ui = vi.i.getItem(ki)) && void 0 !== ui ? ui : 0);
+           "gifted" === ii && vi.i.setItem(ki, ei), this.showNow({
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L847` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L847) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L847)

```diff
-         VV !== this.shown && (this.shown = VV, jV.i.wX(aV, VV))
+         ii !== this.shown && (this.shown = ii, Zi.h.dS(ji, ii))
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L850)

```diff
-         this.fl && (clearTimeout(this.fl), this.fl = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
+         this.xW && (clearTimeout(this.xW), this.xW = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L889-L890` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L889-L890) · [Before (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L889-L890)

```diff
-         const fV = Math.max(0, GV.awaySpeed) * ((null !== (kV = this.averageRoundTrip) && void 0 !== kV ? kV : 300) / 1e3);
-         return GV.distance + fV > 5 ? 0 : (this.state = "predicted", this.predictedAt = VV, 500 + (null !== (iV = this.averageRoundTrip) && void 0 !== iV ? iV : 0))
+         const mi = Math.max(0, ui.awaySpeed) * ((null !== (ei = this.averageRoundTrip) && void 0 !== ei ? ei : 300) / 1e3);
+         return ui.distance + mi > 5 ? 0 : (this.state = "predicted", this.predictedAt = ii, 500 + (null !== (Ri = this.averageRoundTrip) && void 0 !== Ri ? Ri : 0))
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L905)

```diff
-         return !("predicted" !== this.state || VV - this.predictedAt < 1200 + (null !== (GV = this.averageRoundTrip) && void 0 !== GV ? GV : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(VV, VV - this.predictedAt), !0)
+         return !("predicted" !== this.state || ii - this.predictedAt < 1200 + (null !== (ui = this.averageRoundTrip) && void 0 !== ui ? ui : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ii, ii - this.predictedAt), !0)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L917)

```diff
-         }), null !== (VV = this.averageRoundTrip) && void 0 !== VV ? VV : 0);
+         }), null !== (ii = this.averageRoundTrip) && void 0 !== ii ? ii : 0);
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L928) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L928)

```diff
-         this.averageRoundTrip = null === this.averageRoundTrip ? FV : this.averageRoundTrip + .3 * (FV - this.averageRoundTrip), this.recentRoundTrips.push({
+         this.averageRoundTrip = null === this.averageRoundTrip ? Ui : this.averageRoundTrip + .3 * (Ui - this.averageRoundTrip), this.recentRoundTrips.push({
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L969` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L969) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L969)

```diff
-           this.stopRing(), this.ring = VV, this.ringFill = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".SecretSantaRingFill")) && void 0 !== GV ? GV : null;
+           this.stopRing(), this.ring = ii, this.ringFill = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.querySelector(".SecretSantaRingFill")) && void 0 !== ui ? ui : null;
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L981` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L981) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L981)

```diff
-         this.district.reset(), this.tips.clear(), this.wX({
+         this.district.reset(), this.tips.clear(), this.dS({
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L992) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L992)

```diff
-         VV !== this.view.bells && this.wX({
+         ii !== this.view.bells && this.dS({
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1003` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1003) · [Before (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1003)

```diff
-         lV !== this.view.pulse && (this.targetFreshAt = performance.now()), this.wX({
+         Wi !== this.view.pulse && (this.targetFreshAt = performance.now()), this.dS({
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1016` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1016) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1016)

```diff
-           KV = null !== (GV = VV.santaStatusTreeLitInMs) && void 0 !== GV ? GV : null,
+           li = null !== (ui = ii.santaStatusTreeLitInMs) && void 0 !== ui ? ui : null,
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1019-L1020` → after: `L1019-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1019-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1019-L1020) · [Before (L1019-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1019-L1020)

```diff
-           dV = IV && 0 === this.view.rushBannerAt ? kV : this.view.rushBannerAt;
-         this.wX({
+           vi = Ii && 0 === this.view.rushBannerAt ? ei : this.view.rushBannerAt;
+         this.dS({
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1037` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1037) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1037)

```diff
-         const FV = this.wrap.WX(performance.now(), VV, GV);
+         const Ui = this.wrap.oS(performance.now(), ii, ui);
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1053) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1053)

```diff
-         })) && void 0 !== GV ? GV : null
+         })) && void 0 !== ui ? ui : null
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1064-L1066` → after: `L1064-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1064-L1066) · [Before (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1064-L1066)

```diff
-         }(VV) / Math.PI), XV = `${yV.toFixed(1)}% ${IV.toFixed(1)}% ${dV}`;
-         XV !== this.drawnArrow && (this.drawnArrow = XV, this.arrow.style.left = `${yV.toFixed(1)}%`, this.arrow.style.top = `${IV.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${dV}deg)`), this.district.update(FV, fV, KV, oV(FV, GV[0], GV[2]), this.ma … [truncated]
-         const MV = "hunting" === (null === kV || void 0 === kV ? void 0 : kV.santaHintState) ? kV : null,
+         }(ii) / Math.PI), Si = `${Gi.toFixed(1)}% ${Ii.toFixed(1)}% ${vi}`;
+         Si !== this.drawnArrow && (this.drawnArrow = Si, this.arrow.style.left = `${Gi.toFixed(1)}%`, this.arrow.style.top = `${Ii.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${vi}deg)`), this.district.update(Ui, mi, li, si(Ui, ui[0], ui[2]), this.ma … [truncated]
+         const Pi = "hunting" === (null === ei || void 0 === ei ? void 0 : ei.santaHintState) ? ei : null,
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1083` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1083) · [Before (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1083)

```diff
-         this.view = VV, document.body.classList.toggle(JV, VV.shown), document.body.classList.toggle(uV, VV.shown && 0 !== VV.naughtyEndsAt), VV.shown && (this.clearFinishEnd(), document.body.classList.add(EV)), jV.i.wX(UV, VV, !0)
+         this.view = ii, document.body.classList.toggle(Ni, ii.shown), document.body.classList.toggle(Ki, ii.shown && 0 !== ii.naughtyEndsAt), ii.shown && (this.clearFinishEnd(), document.body.classList.add(yi)), Zi.h.dS(fi, ii, !0)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1087` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1087) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1087)

```diff
-           this.endTimer = null, this.wrap.stop(), this.wX({
+           this.endTimer = null, this.wrap.stop(), this.dS({
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1160` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1160) · [Before (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1160)

```diff
-       return 0 === VV || GV - VV > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? GV : Math.min(VV, GV)
+       return 0 === ii || ui - ii > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? ui : Math.min(ii, ui)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1162` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1162) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1162)

```diff
-     var SV = FV(1444);
+     var ai = Ui(1366);
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1170` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1170) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1170)

```diff
-         } = (0, yV.l)(["isTouchScreen"]), kV = (0, IV.x)(), {
+         } = (0, Gi.j)(["isTouchScreen"]), ei = (0, Ii.v)(), {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1172` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1172) · [Before (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1172)

```diff
-         } = (0, XV.D)(), fV = (0, LV.f)(UV, GV.getView()).shown, jV = (0, MV.h)(), [RV] = (0, iV.useState)((() => {
+         } = (0, Si.H)(), mi = (0, Di.i)(fi, ui.getView()).shown, Zi = (0, Pi.i)(), [Xi] = (0, Ri.useState)((() => {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1174` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1174) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1174)

```diff
-           return null !== (VV = dV.j.getItem(PV)) && void 0 !== VV ? VV : 0
+           return null !== (ii = vi.i.getItem(Ai)) && void 0 !== ii ? ii : 0
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1185` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1185) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1185)

```diff
-           !tV || jV || oV.current || (oV.current = !0, dV.j.setItem(PV, RV + 1))
+           !ti || Zi || si.current || (si.current = !0, vi.i.setItem(Ai, Xi + 1))
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1187-L1188` → after: `L1187-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1187-L1188) · [Before (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1187-L1188)

```diff
-           !eV && YV && fV && OV && (GV.tips.show("give"), dV.j.setItem(PV, RV + 1), gV(!0))
-         }), [eV, YV, fV, OV, GV, RV]), (0, MV.j)(tV ? "secretSanta" : null, jV, (() => {
+           !Qi && Yi && mi && Oi && (ui.tips.show("give"), vi.i.setItem(Ai, Xi + 1), zi(!0))
+         }), [Qi, Yi, mi, Oi, ui, Xi]), (0, Pi.k)(ti ? "secretSanta" : null, Zi, (() => {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1194` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1194) · [Before (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1194)

```diff
-           children: [(0, SV.jsx)(MV.g, {}), (0, SV.jsx)(MV.b, {
+           children: [(0, ai.jsx)(Pi.g, {}), (0, ai.jsx)(Pi.d, {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1197` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1197) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1197)

```diff
-           }), (0, SV.jsx)(MV.b, {
+           }), (0, ai.jsx)(Pi.d, {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1200) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1200)

```diff
-           }), kV && (0, SV.jsx)(MV.b, {
+           }), ei && (0, ai.jsx)(Pi.d, {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1206-L1209` → after: `L1206-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1206-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1206-L1209) · [Before (L1206-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1206-L1209)

```diff
-     var nV = FV(89),
-       xV = FV(1897),
-       sV = FV(42351),
-       NV = FV(6425);
+     var bi = Ui(96),
+       Ji = Ui(1845),
+       wi = Ui(42336),
+       Bi = Ui(6713);
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1219)

```diff
-       const kV = (0, LV.f)(UV, GV.getView()).shown,
+       const ei = (0, Di.i)(fi, ui.getView()).shown,
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1222-L1223` → after: `L1222-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1222-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1222-L1223) · [Before (L1222-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1222-L1223)

```diff
-         } = (0, yV.l)(["clientEscMenuOptions"]),
-         fV = lV.touchActionButtons ? sV.e.Context : sV.e.Primary,
+         } = (0, Gi.j)(["clientEscMenuOptions"]),
+         mi = Wi.touchActionButtons ? wi.i.Context : wi.i.Primary,
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1225` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1225) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1225)

```diff
-       return (0, LV.d)(NV.c, (() => {
+       return (0, Di.h)(Bi.d, (() => {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1240-L1241` → after: `L1240-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1240-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1240-L1241) · [Before (L1240-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1240-L1241)

```diff
-       } = (0, XV.D)();
-       return (0, SV.jsx)(sV.d, {
+       } = (0, Si.H)();
+       return (0, ai.jsx)(wi.e, {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1246` → after: `L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1246) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1246)

```diff
-         ...(0, sV.k)((VV => {
+         ...(0, wi.l)((ii => {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1254)

```diff
-     var QV = FV(948);
+     var uu = Ui(914);
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1261` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1261) · [Before (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1261)

```diff
-       const KV = lV > 0 ? (kV * GV[0] + iV * GV[2]) / lV : 0;
+       const li = Wi > 0 ? (ei * ui[0] + Ri * ui[2]) / Wi : 0;
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1271) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1271)

```diff
-       FG = QV.h.Ij * QV.h.playerEyeToHeightRatio;
+       Ru = uu.e.oD * uu.e.playerEyeToHeightRatio;
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1280` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1280) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1280)

```diff
-         const kV = this.shown && GV && !FV ? this.Rj(VV, GV) : null;
+         const ei = this.shown && ui && !Ui ? this.wD(ii, ui) : null;
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1326` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1326) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1326)

```diff
-             return null !== (iV = null === (lV = fV) || void 0 === lV ? void 0 : lV.id) && void 0 !== iV ? iV : null
+             return null !== (Ri = null === (Wi = mi) || void 0 === Wi ? void 0 : Wi.id) && void 0 !== Ri ? Ri : null
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1376-L1380` → after: `L1376-L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1376-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1376-L1380) · [Before (L1376-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1376-L1380)

```diff
-     var iG = FV(42367),
-       lG = FV(6669),
-       fG = FV(1463),
-       KG = FV(1649),
-       yG = FV(42374);
+     var mu = Ui(42352),
+       lu = Ui(6929),
+       Gu = Ui(1390),
+       Iu = Ui(1557),
+       vu = Ui(42359);
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1419` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1419) · [Before (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1419)

```diff
-       } = (0, XV.D)(), kV = (0, yG.j)(GV);
+       } = (0, Si.H)(), ei = (0, vu.h)(ui);
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1465)

```diff
-         } = (0, XV.D)(), kV = (0, LV.f)(OV, GV.district.getBanner()), [lV, fV] = (0, iV.useState)(null), yV = function(VV) {
+         } = (0, Si.H)(), ei = (0, Di.i)(Oi, ui.district.getBanner()), [Wi, mi] = (0, Ri.useState)(null), Gi = function(ii) {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1490` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1490) · [Before (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1490)

```diff
-           className: KV()(eG, `District-${kV.key}`),
+           className: li()(Yu, `District-${ei.key}`),
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1505` → after: `L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1505) · [Before (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1505)

```diff
-           }), FV(`secretSantaHud:district_${kV.key}`)]
+           }), Ui(`secretSantaHud:district_${ei.key}`)]
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1508-L1509` → after: `L1508-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1508-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1508-L1509) · [Before (L1508-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1508-L1509)

```diff
-     var wG = FV(2696),
-       oG = FV(1628);
+     var Ou = Ui(2659),
+       tu = Ui(1537);
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1520` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1520) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1520)

```diff
-       } = (0, XV.D)();
+       } = (0, Si.H)();
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1522` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1522) · [Before (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1522)

```diff
-         className: KV()("SecretSantaScarf", `Scarf-${GV}`, FV),
+         className: li()("SecretSantaScarf", `Scarf-${ui}`, Ui),
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1525` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1525) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1525)

```diff
-         }), kV(`secretSantaHud:scarfName_${GV}`)]
+         }), ei(`secretSantaHud:scarfName_${ui}`)]
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1542` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1542) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1542)

```diff
-       } = (0, XV.D)();
+       } = (0, Si.H)();
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1544` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1544) · [Before (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1544)

```diff
-         className: KV()("SecretSantaHat", `Hat-${GV}`, FV),
+         className: li()("SecretSantaHat", `Hat-${ui}`, Ui),
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1550` → after: `L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1550) · [Before (L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1550)

```diff
-         }), kV(`secretSantaHud:hatName_${GV}`)]
+         }), ei(`secretSantaHud:hatName_${ui}`)]
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1561` → after: `L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1561) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1561)

```diff
-       } = (0, XV.D)();
+       } = (0, Si.H)();
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1563` → after: `L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1563) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1563)

```diff
-         className: KV()("SecretSantaDistrictName", void 0 !== GV && `District-${GV}`, FV),
+         className: li()("SecretSantaDistrictName", void 0 !== ui && `District-${ui}`, Ui),
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1566` → after: `L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1566) · [Before (L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1566)

```diff
-         }), " ", void 0 !== GV ? kV(`secretSantaHud:district_${GV}`) : "?"]
+         }), " ", void 0 !== ui ? ei(`secretSantaHud:district_${ui}`) : "?"]
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1577` → after: `L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1577) · [Before (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1577)

```diff
-       } = (0, XV.D)();
+       } = (0, Si.H)();
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1627` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1627) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1627)

```diff
-         } = (0, XV.D)(), jV = (0, wG.i)("hiddenPlayerNames"), RV = null !== (GV = null === yV || void 0 === yV ? void 0 : yV.santaHintState) && void 0 !== GV ? GV : "none", eV = null !== (FV = null === yV || void 0 === yV ? void 0 : yV.santaHintTargetName) && void 0 !== FV ? FV : … [truncated]
+         } = (0, Si.H)(), Zi = (0, Ou.j)("hiddenPlayerNames"), Xi = null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.santaHintState) && void 0 !== ui ? ui : "none", Qi = null !== (Ui = null === Gi || void 0 === Gi ? void 0 : Gi.santaHintTargetName) && void 0 !== Ui ? Ui : … [truncated]
```
