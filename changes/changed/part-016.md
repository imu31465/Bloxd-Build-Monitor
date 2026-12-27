# Changed — Bundle Modifications Report (Part 016 / 125)

- **Updated at**: `2026-12-27T19:57 JST`
- **Part**: `16 / 125` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (2848 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 209. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2307-L2308` → after: `L2264-L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2264-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2264-L2265) · [Before (L2307-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2307-L2308)

```diff
-           const ui = (0, lu.N)(ii.rankingWindow),
-             Ui = ii.sessionDurationHistogram ? (0, lu.R)(ii.sessionDurationHistogram.sessionCounts, ii.sessionDurationHistogram.maxBucketMinute) : null;
+           const fZ = (0, Gf.R)(ZZ.rankingWindow),
+             QZ = ZZ.sessionDurationHistogram ? (0, Gf.U)(ZZ.sessionDurationHistogram.sessionCounts, ZZ.sessionDurationHistogram.maxBucketMinute) : null;
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2312` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2269) · [Before (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2312)

```diff
-             points: (0, lu.U)(ii).map(ZU),
+             points: (0, Gf.Y)(ZZ).map(vQ),
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2338` → after: `L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2295) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2338)

```diff
-             Ui = Date.parse(`${ii.endDay}T00:00:00Z`),
+             QZ = Date.parse(`${ZZ.endDay}T00:00:00Z`),
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2393` → after: `L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2350) · [Before (L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2393)

```diff
-               comparisonValue: null !== (ui = null === ei || void 0 === ei ? void 0 : ei.p50) && void 0 !== ui ? ui : null,
+               comparisonValue: null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.p50) && void 0 !== fZ ? fZ : null,
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2408` → after: `L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2365) · [Before (L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2408)

```diff
-           return null !== (Ui = ii.survivalPercents[ui]) && void 0 !== Ui ? Ui : SU
+           return null !== (QZ = ZZ.survivalPercents[fZ]) && void 0 !== QZ ? QZ : IQ
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2412` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2369) · [Before (L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2412)

```diff
-           const ui = (0, lu.R)(ii.survivalPercents.map(((ui, Ui) => {
+           const fZ = (0, Gf.U)(ZZ.survivalPercents.map(((fZ, QZ) => {
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2415` → after: `L2372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2372) · [Before (L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2415)

```diff
-               mi = null !== (ei = null === (Ri = ii.survivalPercents[Ui + 1]) || void 0 === Ri ? void 0 : Ri.p50) && void 0 !== ei ? ei : 0;
+               pZ = null !== (aZ = null === (sZ = ZZ.survivalPercents[QZ + 1]) || void 0 === sZ ? void 0 : sZ.p50) && void 0 !== aZ ? aZ : 0;
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2419-L2420` → after: `L2376-L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2376-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2376-L2377) · [Before (L2419-L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2419-L2420)

```diff
-             percentStayedSessions: OU(ii, lu.i),
-             percentLongSessions: OU(ii, lu.e),
+             percentStayedSessions: JQ(ZZ, Gf.j),
+             percentLongSessions: JQ(ZZ, Gf.d),
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2597` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2554) · [Before (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2597)

```diff
-           return null !== (ui = hU.find((ui => ui.key === ii))) && void 0 !== ui ? ui : null
+           return null !== (fZ = WQ.find((fZ => fZ.key === ZZ))) && void 0 !== fZ ? fZ : null
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2602` → after: `L2559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2559) · [Before (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2602)

```diff
-           return null !== (ui = kU.get(rU(ii))) && void 0 !== ui ? ui : null
+           return null !== (fZ = eQ.get(LQ(ZZ))) && void 0 !== fZ ? fZ : null
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2615-L2616` → after: `L2572-L2573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2572-L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2572-L2573) · [Before (L2615-L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2615-L2616)

```diff
-         var yU = Ui(9739),
-           KU = Ui(899);
+         var PQ = QZ(9988),
+           UQ = QZ(887);
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2625` → after: `L2582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2582) · [Before (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2625)

```diff
-           return "all" === ii || null !== ui && Date.parse(`${ui}T00:00:00Z`) <= Ui
+           return "all" === ZZ || null !== fZ && Date.parse(`${fZ}T00:00:00Z`) <= QZ
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2674` → after: `L2631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2631) · [Before (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2674)

```diff
-           } = (0, Xi.H)();
+           } = (0, uZ.J)();
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2687` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2644) · [Before (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2687)

```diff
-             children: [(0, Vi.jsx)(Oi.e, {
+             children: [(0, XZ.jsx)(JZ.d, {
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2708` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2665) · [Before (L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2708)

```diff
-           } = (0, Xi.H)();
+           } = (0, uZ.J)();
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2737` → after: `L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2694) · [Before (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2737)

```diff
-             children: [(0, Vi.jsx)(Oi.e, {
+             children: [(0, XZ.jsx)(JZ.d, {
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2759` → after: `L2716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2716) · [Before (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2759)

```diff
-           return (0, Vi.jsxs)(su.e, {
+           return (0, XZ.jsxs)(hf.d, {
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2773` → after: `L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2730) · [Before (L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2773)

```diff
-               }), void 0 === Ui && (0, Vi.jsx)(Oi.e, {
+               }), void 0 === QZ && (0, XZ.jsx)(JZ.d, {
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2805-L2806` → after: `L2762-L2763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2762-L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2762-L2763) · [Before (L2805-L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2805-L2806)

```diff
-           } = (0, Xi.H)(), Hi = ii => function(ii, ui, Ui) {
-             return "all" === ui ? ii : Ui("studio:titleWithDevice", {
+           } = (0, uZ.J)(), dZ = ZZ => function(ZZ, fZ, QZ) {
+             return "all" === fZ ? ZZ : QZ("studio:titleWithDevice", {
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2875` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2832) · [Before (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2875)

```diff
-             iu = (0, ei.useMemo)((() => Ci ? (0, lu.U)(Ci) : []), [Ci]),
+             jZ = (0, aZ.useMemo)((() => wZ ? (0, Gf.Y)(wZ) : []), [wZ]),
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2878` → after: `L2835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2835) · [Before (L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2878)

```diff
-               const ii = (0, lu.K)(iu, Ai);
+               const ZZ = (0, Gf.O)(jZ, OZ);
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2880-L2882` → after: `L2837-L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2837-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2837-L2839) · [Before (L2880-L2882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2880-L2882)

```diff
-                 plays: dU((0, lu.Q)(ii, "plays"), sU(uu, Ai, "plays")),
-                 sessionsPerPlayer: dU((0, lu.Q)(ii, "sessionsPerPlayer"), sU(uu, Ai, "sessionsPerPlayer")),
-                 avgSessionMs: dU((0, lu.Q)(ii, "avgSessionMs"), sU(uu, Ai, "avgSessionMs"))
+                 plays: oQ((0, Gf.T)(ZZ, "plays"), nQ(BZ, OZ, "plays")),
+                 sessionsPerPlayer: oQ((0, Gf.T)(ZZ, "sessionsPerPlayer"), nQ(BZ, OZ, "sessionsPerPlayer")),
+                 avgSessionMs: oQ((0, Gf.T)(ZZ, "avgSessionMs"), nQ(BZ, OZ, "avgSessionMs"))
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2885-L2887` → after: `L2842-L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2842-L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2842-L2844) · [Before (L2885-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2885-L2887)

```diff
-             eu = (0, ei.useMemo)((() => "loaded" !== oi.status ? [] : dU((0, lu.P)(oi.ccuStats.ccu, oi.ccuStats), Li.ccuPoints)), [oi, Li.ccuPoints]),
-             Ru = null !== (ui = null === Ci || void 0 === Ci ? void 0 : Ci.sessionDurationHistogram) && void 0 !== ui ? ui : null,
-             mu = (0, ei.useMemo)((() => Ru ? (0, lu.R)(Ru.sessionCounts, Ru.maxBucketMinute) : null), [Ru]),
+             ff = (0, aZ.useMemo)((() => "loaded" !== kZ.status ? [] : oQ((0, Gf.S)(kZ.ccuStats.ccu, kZ.ccuStats), xZ.ccuPoints)), [kZ, xZ.ccuPoints]),
+             Qf = null !== (fZ = null === wZ || void 0 === wZ ? void 0 : wZ.sessionDurationHistogram) && void 0 !== fZ ? fZ : null,
+             sf = (0, aZ.useMemo)((() => Qf ? (0, Gf.U)(Qf.sessionCounts, Qf.maxBucketMinute) : null), [Qf]),
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2890-L2891` → after: `L2847-L2848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2847-L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2847-L2848) · [Before (L2890-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2890-L2891)

```diff
-             vu = (0, ei.useMemo)((() => Ci ? (0, lu.N)(Ci.rankingWindow) : null), [Ci]),
-             Su = (0, ei.useMemo)((() => Ci ? (0, lu.N)(Ci.previousRankingWindow) : null), [Ci]),
+             rf = (0, aZ.useMemo)((() => wZ ? (0, Gf.R)(wZ.rankingWindow) : null), [wZ]),
+             Nf = (0, aZ.useMemo)((() => wZ ? (0, Gf.R)(wZ.previousRankingWindow) : null), [wZ]),
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2902` → after: `L2859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2859) · [Before (L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2902)

```diff
-             Qu = null !== (Ui = null === Ci || void 0 === Ci ? void 0 : Ci.rankingWindow.days) && void 0 !== Ui ? Ui : Ii.tb,
+             vf = null !== (QZ = null === wZ || void 0 === wZ ? void 0 : wZ.rankingWindow.days) && void 0 !== QZ ? QZ : NZ.lb,
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2907` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2864) · [Before (L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2907)

```diff
-               days: null !== (Ri = null === Ru || void 0 === Ru ? void 0 : Ru.days) && void 0 !== Ri ? Ri : Qu
+               days: null !== (sZ = null === Qf || void 0 === Qf ? void 0 : Qf.days) && void 0 !== sZ ? sZ : vf
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2909-L2911` → after: `L2866-L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2866-L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2866-L2868) · [Before (L2909-L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2909-L2911)

```diff
-             du = null !== (Wi = null === Ci || void 0 === Ci ? void 0 : Ci.sessionsPerPlayerWindowDays) && void 0 !== Wi ? Wi : Ii.tb,
-             su = null !== (mi = null === Gu || void 0 === Gu ? void 0 : Gu.percentStayedSessions) && void 0 !== mi ? mi : null,
-             Ou = null !== (li = null === Gu || void 0 === Gu ? void 0 : Gu.percentLongSessions) && void 0 !== li ? li : null,
+             zf = null !== (GZ = null === wZ || void 0 === wZ ? void 0 : wZ.sessionsPerPlayerWindowDays) && void 0 !== GZ ? GZ : NZ.lb,
+             hf = null !== (pZ = null === pf || void 0 === pf ? void 0 : pf.percentStayedSessions) && void 0 !== pZ ? pZ : null,
+             of = null !== (yZ = null === pf || void 0 === pf ? void 0 : pf.percentLongSessions) && void 0 !== yZ ? yZ : null,
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2915` → after: `L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2872) · [Before (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2915)

```diff
-                 sessions: (0, Gi.Q)(mu.totalSessions)
+                 sessions: (0, rZ.M)(sf.totalSessions)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2918-L2919` → after: `L2875-L2876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2875-L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2875-L2876) · [Before (L2918-L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2918-L2919)

```diff
-             Tu = null !== (vi = null === Ci || void 0 === Ci ? void 0 : Ci.platformDataStartDay) && void 0 !== vi ? vi : null,
-             qu = null !== Ci && oU(ji, Tu, Date.parse(`${Ci.endDay}T00:00:00Z`) - (2 * Qu - 1) * Pi.f),
+             Jf = null !== (gZ = null === wZ || void 0 === wZ ? void 0 : wZ.platformDataStartDay) && void 0 !== gZ ? gZ : null,
+             bf = null !== wZ && VQ(eZ, Jf, Date.parse(`${wZ.endDay}T00:00:00Z`) - (2 * vf - 1) * CZ.e),
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2923` → after: `L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2880) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2923)

```diff
-                 value: qu ? (0, lu.A)(null !== (ui = null === vu || void 0 === vu ? void 0 : vu[ii]) && void 0 !== ui ? ui : null, null !== (Ui = null === Su || void 0 === Su ? void 0 : Su[ii]) && void 0 !== Ui ? Ui : null) : null,
+                 value: bf ? (0, Gf.G)(null !== (fZ = null === rf || void 0 === rf ? void 0 : rf[ZZ]) && void 0 !== fZ ? fZ : null, null !== (QZ = null === Nf || void 0 === Nf ? void 0 : Nf[ZZ]) && void 0 !== QZ ? QZ : null) : null,
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2927-L2928` → after: `L2884-L2885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2884-L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2884-L2885) · [Before (L2927-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2927-L2928)

```diff
-             gu = null !== (Si = null === (Di = Uu.plays[0]) || void 0 === Di ? void 0 : Di.dateMs) && void 0 !== Si ? Si : null,
-             ru = null === Tu || null === gu || oU(ji, Tu, gu) ? null : FU(Date.parse(`${Tu}T00:00:00Z`), ni),
+             Wf = null !== (IZ = null === (KZ = Zf.plays[0]) || void 0 === KZ ? void 0 : KZ.dateMs) && void 0 !== IZ ? IZ : null,
+             Sf = null === Jf || null === Wf || VQ(eZ, Jf, Wf) ? null : DQ(Date.parse(`${Jf}T00:00:00Z`), MZ),
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2936` → after: `L2893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2893) · [Before (L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2936)

```diff
-             ju = "all" === ji ? gi.ranks : null !== (Zi = gi.ranksByPlatform[ji]) && void 0 !== Zi ? Zi : null,
+             ef = "all" === eZ ? WZ.ranks : null !== (vZ = WZ.ranksByPlatform[eZ]) && void 0 !== vZ ? vZ : null,
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2949` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2906) · [Before (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2949)

```diff
-                 change: (0, lu.A)(ii, ui.p50)
+                 change: (0, Gf.G)(ZZ, fZ.p50)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2954` → after: `L2911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2911) · [Before (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2954)

```diff
-               return Eu(null !== (Ui = null === vu || void 0 === vu ? void 0 : vu[ii]) && void 0 !== Ui ? Ui : null, null !== (ei = null === uu || void 0 === uu ? void 0 : uu.ranking[ii]) && void 0 !== ei ? ei : null, ui)
+               return Ef(null !== (QZ = null === rf || void 0 === rf ? void 0 : rf[ZZ]) && void 0 !== QZ ? QZ : null, null !== (aZ = null === BZ || void 0 === BZ ? void 0 : BZ.ranking[ZZ]) && void 0 !== aZ ? aZ : null, fZ)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2978` → after: `L2935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2935) · [Before (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L2978)

```diff
-                     formatValue: lu.k,
+                     formatValue: Gf.l,
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3018` → after: `L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2975) · [Before (L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3018)

```diff
-                           return "bloxd" === ii ? ui("studio:rankCategoryAllGames") : "playerSchematic" === ii ? ui("studio:rankCategoryCustomGames") : (0, Ii.Db)(ii)
+                           return "bloxd" === ZZ ? fZ("studio:rankCategoryAllGames") : "playerSchematic" === ZZ ? fZ("studio:rankCategoryCustomGames") : (0, NZ.vb)(ZZ)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3024` → after: `L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2981) · [Before (L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3024)

```diff
-                         className: void 0 !== Ri ? `StudioMetricCardTopRank StudioMetricCardTopRank${Ui}` : void 0,
+                         className: void 0 !== sZ ? `StudioMetricCardTopRank StudioMetricCardTopRank${QZ}` : void 0,
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3026` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L2983) · [Before (L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3026)

```diff
-                         value: null !== Ui ? `#${(0,Gi.Q)(Ui)}` : ni("studio:unranked"),
+                         value: null !== QZ ? `#${(0,rZ.M)(QZ)}` : MZ("studio:unranked"),
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3045` → after: `L3002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3002) · [Before (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3045)

```diff
-                     value: vu && null !== vu.avgDailyPlays ? (0, Gi.Q)(Math.round(vu.avgDailyPlays)) : "-",
+                     value: rf && null !== rf.avgDailyPlays ? (0, rZ.M)(Math.round(rf.avgDailyPlays)) : "-",
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3050` → after: `L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3007) · [Before (L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3050)

```diff
-                     comparison: Nu("avgDailyPlays", (ii => (0, Gi.Q)(Math.round(ii)))),
+                     comparison: Hf("avgDailyPlays", (ZZ => (0, rZ.M)(Math.round(ZZ)))),
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3055` → after: `L3012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3012) · [Before (L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3055)

```diff
-                     value: vu && null !== vu.avgSessionMs ? (0, lu.s)(vu.avgSessionMs) : "-",
+                     value: rf && null !== rf.avgSessionMs ? (0, Gf.v)(rf.avgSessionMs) : "-",
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3060` → after: `L3017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3017) · [Before (L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3060)

```diff
-                     comparison: Nu("avgSessionMs", lu.s),
+                     comparison: Hf("avgSessionMs", Gf.v),
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3065` → after: `L3022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3022) · [Before (L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3065)

```diff
-                     value: vu && null !== vu.sessionsPerPlayer ? (0, Fi.g)(vu.sessionsPerPlayer) : "-",
+                     value: rf && null !== rf.sessionsPerPlayer ? (0, VZ.f)(rf.sessionsPerPlayer) : "-",
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3070` → after: `L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3027) · [Before (L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3070)

```diff
-                     comparison: Nu("sessionsPerPlayer", Fi.g),
+                     comparison: Hf("sessionsPerPlayer", VZ.f),
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3095` → after: `L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3052) · [Before (L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3095)

```diff
-                   children: [(0, Vi.jsx)(Oi.e, {
+                   children: [(0, XZ.jsx)(JZ.d, {
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3099` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3056) · [Before (L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3099)

```diff
-                   }), (0, Vi.jsx)(si.e, {
+                   }), (0, XZ.jsx)(nZ.d, {
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3115` → after: `L3072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3072) · [Before (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3115)

```diff
-                     formatValue: Gi.Q,
+                     formatValue: rZ.M,
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3127` → after: `L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3084) · [Before (L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3127)

```diff
-                     formatValue: lu.s,
+                     formatValue: Gf.v,
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3141` → after: `L3098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3098) · [Before (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3141)

```diff
-                     formatValue: Fi.g,
+                     formatValue: VZ.f,
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3163` → after: `L3120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3120) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3163)

```diff
-                       minutes: lu.i
+                       minutes: Gf.j
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3165` → after: `L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3122) · [Before (L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3165)

```diff
-                     value: null === su ? "-" : (0, lu.p)(su),
+                     value: null === hf ? "-" : (0, Gf.t)(hf),
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3167` → after: `L3124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3124) · [Before (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3167)

```diff
-                       minutes: lu.i,
+                       minutes: Gf.j,
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3170` → after: `L3127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3127) · [Before (L3170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3170)

```diff
-                     comparison: Eu(su, null !== (zi = null === Iu || void 0 === Iu ? void 0 : Iu.percentStayedSessions) && void 0 !== zi ? zi : null, lu.p),
+                     comparison: Ef(hf, null !== (zZ = null === yf || void 0 === yf ? void 0 : yf.percentStayedSessions) && void 0 !== zZ ? zZ : null, Gf.t),
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3175` → after: `L3132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3132) · [Before (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3175)

```diff
-                     value: null === Gu ? "-" : (0, lu.t)(Gu.medianMinute, null !== (Yi = null === mu || void 0 === mu ? void 0 : mu.maxBucketMinute) && void 0 !== Yi ? Yi : 0),
+                     value: null === pf ? "-" : (0, Gf.z)(pf.medianMinute, null !== (hZ = null === sf || void 0 === sf ? void 0 : sf.maxBucketMinute) && void 0 !== hZ ? hZ : 0),
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3179` → after: `L3136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3136) · [Before (L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3179)

```diff
-                     comparison: Eu(null !== (di = null === Gu || void 0 === Gu ? void 0 : Gu.medianMinute) && void 0 !== di ? di : null, vU(null !== (ti = null === Iu || void 0 === Iu ? void 0 : Iu.medianMinute) && void 0 !== ti ? ti : null), (ii => {
+                     comparison: Ef(null !== (oZ = null === pf || void 0 === pf ? void 0 : pf.medianMinute) && void 0 !== oZ ? oZ : null, gQ(null !== (cZ = null === yf || void 0 === yf ? void 0 : yf.medianMinute) && void 0 !== cZ ? cZ : null), (ZZ => {
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3181` → after: `L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3138) · [Before (L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3181)

```diff
-                       return (0, lu.t)(ii, null !== (ui = null === uu || void 0 === uu || null === (Ui = uu.dropoffCurve) || void 0 === Ui ? void 0 : Ui.maxBucketMinute) && void 0 !== ui ? ui : 0)
+                       return (0, Gf.z)(ZZ, null !== (fZ = null === BZ || void 0 === BZ || null === (QZ = BZ.dropoffCurve) || void 0 === QZ ? void 0 : QZ.maxBucketMinute) && void 0 !== fZ ? fZ : 0)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3187` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3144) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3187)

```diff
-                       minutes: lu.e
+                       minutes: Gf.d
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3189` → after: `L3146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3146) · [Before (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3189)

```diff
-                     value: null === Ou ? "-" : (0, lu.p)(Ou),
+                     value: null === of ? "-" : (0, Gf.t)(of),
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3191` → after: `L3148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3148) · [Before (L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3191)

```diff
-                       minutes: lu.e,
+                       minutes: Gf.d,
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3194-L3195` → after: `L3151-L3152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3151-L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3151-L3152) · [Before (L3194-L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3194-L3195)

```diff
-                     comparison: Eu(Ou, null !== (Ti = null === Iu || void 0 === Iu ? void 0 : Iu.percentLongSessions) && void 0 !== Ti ? Ti : null, lu.p),
-                     isPlaceholder: null === Ou
+                     comparison: Ef(of, null !== (bZ = null === yf || void 0 === yf ? void 0 : yf.percentLongSessions) && void 0 !== bZ ? bZ : null, Gf.t),
+                     isPlaceholder: null === of
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3209` → after: `L3166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3166) · [Before (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3209)

```diff
-                     comparisonCurve: null !== (qi = null === uu || void 0 === uu ? void 0 : uu.dropoffCurve) && void 0 !== qi ? qi : null,
+                     comparisonCurve: null !== (AZ = null === BZ || void 0 === BZ ? void 0 : BZ.dropoffCurve) && void 0 !== AZ ? AZ : null,
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3211` → after: `L3168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3168) · [Before (L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3211)

```diff
-                     onMinuteClick: null !== Ni && void 0 !== Ni ? Ni : void 0
+                     onMinuteClick: null !== iZ && void 0 !== iZ ? iZ : void 0
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3231` → after: `L3188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3188) · [Before (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3231)

```diff
-               rank: null !== (ui = Ui.get(ii)) && void 0 !== ui ? ui : null
+               rank: null !== (fZ = QZ.get(ZZ)) && void 0 !== fZ ? fZ : null
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3245` → after: `L3202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3202) · [Before (L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3245)

```diff
-             ranks: ie(ii, null !== (Ui = ui.rankCategories) && void 0 !== Ui ? Ui : []),
+             ranks: Za(ZZ, null !== (QZ = fZ.rankCategories) && void 0 !== QZ ? QZ : []),
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3299` → after: `L3256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3256) · [Before (L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3299)

```diff
-                 label: null !== (Ui = null === ui || void 0 === ui ? void 0 : ui(ii)) && void 0 !== Ui ? Ui : ii
+                 label: null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ(ZZ)) && void 0 !== QZ ? QZ : ZZ
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3329` → after: `L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3286) · [Before (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3329)

```diff
-         var le = Ui(9757);
+         var ya = QZ(10009);
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3337` → after: `L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3294) · [Before (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3337)

```diff
-           return "reached" === ii || "reached" === ui ? "reached" : null !== ii && void 0 !== ii ? ii : ui
+           return "reached" === ZZ || "reached" === fZ ? "reached" : null !== ZZ && void 0 !== ZZ ? ZZ : fZ
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3346` → after: `L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3303) · [Before (L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3346)

```diff
-           } = (0, Xi.H)(), {
+           } = (0, uZ.J)(), {
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3350-L3351` → after: `L3307-L3308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3307-L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3307-L3308) · [Before (L3350-L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3350-L3351)

```diff
-             return null !== (0, li.i)(ii)
-           }(ui), Gi = (0, le.g)((() => xi.d.getGameAnalyticsLimits(ei, ui)), [ui], Wi && !Ri, "Failed to load game analytics limits");
+             return null !== (0, yZ.h)(ZZ)
+           }(fZ), rZ = (0, ya.h)((() => DZ.d.getGameAnalyticsLimits(aZ, fZ)), [fZ], GZ && !sZ, "Failed to load game analytics limits");
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3362` → after: `L3319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3319) · [Before (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3362)

```diff
-                 ui.set(Ri, (null !== (ei = ui.get(Ri)) && void 0 !== ei ? ei : 0) + 1), Ui = ve(Ui, Ie(Wi, ee.maxEventValuesPerType))
+                 fZ.set(sZ, (null !== (aZ = fZ.get(sZ)) && void 0 !== aZ ? aZ : 0) + 1), QZ = ga(QZ, Na(GZ, aa.maxEventValuesPerType))
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3392` → after: `L3349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3349) · [Before (L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3392)

```diff
-                 children: [(0, Vi.jsx)(Oi.e, {
+                 children: [(0, XZ.jsx)(JZ.d, {
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3394` → after: `L3351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3351) · [Before (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3394)

```diff
-                 }), Ui(`studioAnalyticsLimits:${ui}${Ri?"Reached":"Near"}`)]
+                 }), QZ(`studioAnalyticsLimits:${fZ}${sZ?"Reached":"Near"}`)]
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3399-L3405` → after: `L3356-L3362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3356-L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3356-L3362) · [Before (L3399-L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3399-L3405)

```diff
-         var Pe = Ui(9777),
-           De = Ui(1803),
-           Ze = Ui(7103),
-           Xe = Ui(1915),
-           Qe = Ui(6413),
-           ze = Ui(9761),
-           Ye = Ui(9769);
+         var Ca = QZ(10029),
+           Ka = QZ(1782),
+           va = QZ(7242),
+           ua = QZ(1888),
+           qa = QZ(6489),
+           za = QZ(10017),
+           ha = QZ(10020);
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3408` → after: `L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3365) · [Before (L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3408)

```diff
-           return (0, Pe.o)(ii)
+           return (0, Ca.l)(ZZ)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3424` → after: `L3381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3381) · [Before (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3424)

```diff
-           return "" === ii.event_value ? ii.event_type : `${ii.event_type}: ${ii.event_value}`
+           return "" === ZZ.event_value ? ZZ.event_type : `${ZZ.event_type}: ${ZZ.event_value}`
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3429` → after: `L3386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3386) · [Before (L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3429)

```diff
-           return null !== (ui = ii.alias) && void 0 !== ui ? ui : te(ii)
+           return null !== (fZ = ZZ.alias) && void 0 !== fZ ? fZ : ca(ZZ)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3433` → after: `L3390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3390) · [Before (L3433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3433)

```diff
-           return null === (0, Pe.r)(ii, ui)
+           return null === (0, Ca.q)(ZZ, fZ)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3480` → after: `L3437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3437) · [Before (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3480)

```diff
-                 const ii = "" === Ri ? Wi : `${Ri} ${Wi}`;
+                 const ZZ = "" === sZ ? GZ : `${sZ} ${GZ}`;
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3486` → after: `L3443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3443) · [Before (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3486)

```diff
-                 let mi = (0, Ye.d)(Wi);
+                 let pZ = (0, ha.b)(GZ);
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3513` → after: `L3470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3470) · [Before (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3513)

```diff
-           return ` C ${Ri} ${ui} ${Ri} ${ei} ${Ui} ${ei}`
+           return ` C ${sZ} ${fZ} ${sZ} ${aZ} ${QZ} ${aZ}`
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3521` → after: `L3478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3478) · [Before (L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3521)

```diff
-           return `${ui},${Ui} ${ei},${Ui-Ri} ${ei},${Ui+Ri}`
+           return `${fZ},${QZ} ${aZ},${QZ-sZ} ${aZ},${QZ+sZ}`
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3529` → after: `L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3486) · [Before (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3529)

```diff
-               return (Ui, ei, Ri) => null === ii ? Ui.length * ei * .65 : (ii.font = `${Ri} ${ei}px ${ui}`, ii.measureText(Ui).width)
+               return (QZ, aZ, sZ) => null === ZZ ? QZ.length * aZ * .65 : (ZZ.font = `${sZ} ${aZ}px ${fZ}`, ZZ.measureText(QZ).width)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3534` → after: `L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3491) · [Before (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3534)

```diff
-             Ri.has(ui) && console.warn(`StudioEventGraph got two nodes for ${ui}; drawing the last`), Ri.set(ui, ii)
+             sZ.has(fZ) && console.warn(`StudioEventGraph got two nodes for ${fZ}; drawing the last`), sZ.set(fZ, ZZ)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3540` → after: `L3497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3497) · [Before (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3540)

```diff
-             Ri.has(ui) && Ri.has(Ui) ? ui === Ui ? console.warn(`StudioEventGraph got an edge from ${ui} to itself, which it cannot draw`) : Wi.push({
+             sZ.has(fZ) && sZ.has(QZ) ? fZ === QZ ? console.warn(`StudioEventGraph got an edge from ${fZ} to itself, which it cannot draw`) : GZ.push({
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3544` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3501) · [Before (L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3544)

```diff
-             }) : console.warn(`StudioEventGraph got an edge from ${ui} to ${Ui} with no node at one end`)
+             }) : console.warn(`StudioEventGraph got an edge from ${fZ} to ${QZ} with no node at one end`)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3551` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3508) · [Before (L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3551)

```diff
-               return Math.max(ii, null !== (Ui = ei.value) && void 0 !== Ui ? Ui : 0)
+               return Math.max(ZZ, null !== (QZ = aZ.value) && void 0 !== QZ ? QZ : 0)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3557` → after: `L3514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3514) · [Before (L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3557)

```diff
-               return Ui = ui.value, ei = mi, null === Ui || ei <= 0 ? ye : Math.max(ye, Ke * Math.max(0, Ui) / ei);
+               return QZ = fZ.value, aZ = pZ, null === QZ || aZ <= 0 ? Pa : Math.max(Pa, Ua * Math.max(0, QZ) / aZ);
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3654` → after: `L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3611) · [Before (L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3654)

```diff
-             ii.centreX = null !== (ui = ei.x) && void 0 !== ui ? ui : 0, ii.centreY = null !== (Ui = ei.y) && void 0 !== Ui ? Ui : 0, Qi.set(ii.key, ii)
+             ZZ.centreX = null !== (fZ = aZ.x) && void 0 !== fZ ? fZ : 0, ZZ.centreY = null !== (QZ = aZ.y) && void 0 !== QZ ? QZ : 0, qZ.set(ZZ.key, ZZ)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3670` → after: `L3627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3627) · [Before (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3670)

```diff
-               return (null !== (ui = ii.points) && void 0 !== ui ? ui : []).slice(1, -1)
+               return (null !== (fZ = ZZ.points) && void 0 !== fZ ? fZ : []).slice(1, -1)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3677` → after: `L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3634) · [Before (L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3677)

```diff
-               si.set(ei, Math.max(null !== (Ui = si.get(ei)) && void 0 !== Ui ? Ui : 0, ui))
+               nZ.set(aZ, Math.max(null !== (QZ = nZ.get(aZ)) && void 0 !== QZ ? QZ : 0, fZ))
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3681` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3638) · [Before (L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3681)

```diff
-               return null !== (ui = si.get(Oi(ii))) && void 0 !== ui ? ui : 0
+               return null !== (fZ = nZ.get(JZ(ZZ))) && void 0 !== fZ ? fZ : 0
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3687` → after: `L3644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3644) · [Before (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3687)

```diff
-             ti(null !== (Ui = ii.x) && void 0 !== Ui ? Ui : 0, (null !== (ei = ii.width) && void 0 !== ei ? ei : 0) / 2), di[ui].forEach((ii => {
+             cZ(null !== (QZ = ZZ.x) && void 0 !== QZ ? QZ : 0, (null !== (aZ = ZZ.width) && void 0 !== aZ ? aZ : 0) / 2), oZ[fZ].forEach((ZZ => {
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3703` → after: `L3660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3660) · [Before (L3703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3703)

```diff
-               return null !== (ui = null === (Ui = di[ii][0]) || void 0 === Ui ? void 0 : Ui.y) && void 0 !== ui ? ui : zi(Wi[ii].toKey).centreY
+               return null !== (fZ = null === (QZ = oZ[ZZ][0]) || void 0 === QZ ? void 0 : QZ.y) && void 0 !== fZ ? fZ : zZ(GZ[ZZ].toKey).centreY
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3707` → after: `L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3664) · [Before (L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3707)

```diff
-               return null !== (ui = null === (Ui = ei[ei.length - 1]) || void 0 === Ui ? void 0 : Ui.y) && void 0 !== ui ? ui : zi(Wi[ii].fromKey).centreY
+               return null !== (fZ = null === (QZ = aZ[aZ.length - 1]) || void 0 === QZ ? void 0 : QZ.y) && void 0 !== fZ ? fZ : zZ(GZ[ZZ].fromKey).centreY
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3748-L3751` → after: `L3705-L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3705-L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3705-L3708) · [Before (L3748-L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3748-L3751)

```diff
-                 labelCentreX: null !== (Ui = Pi.x) && void 0 !== Ui ? Ui : 0,
-                 labelCentreY: null !== (ei = Pi.y) && void 0 !== ei ? ei : 0,
-                 labelWidth: null !== (Ri = Pi.width) && void 0 !== Ri ? Ri : 0,
-                 labelHeight: null !== (Wi = Pi.height) && void 0 !== Wi ? Wi : 0
+                 labelCentreX: null !== (QZ = CZ.x) && void 0 !== QZ ? QZ : 0,
+                 labelCentreY: null !== (aZ = CZ.y) && void 0 !== aZ ? aZ : 0,
+                 labelWidth: null !== (sZ = CZ.width) && void 0 !== sZ ? sZ : 0,
+                 labelHeight: null !== (GZ = CZ.height) && void 0 !== GZ ? GZ : 0
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3759-L3760` → after: `L3716-L3717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3716-L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3716-L3717) · [Before (L3759-L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3759-L3760)

```diff
-             width: null !== (ui = ji.width) && void 0 !== ui ? ui : 0,
-             height: null !== (Ui = ji.height) && void 0 !== Ui ? Ui : 0
+             width: null !== (fZ = eZ.width) && void 0 !== fZ ? fZ : 0,
+             height: null !== (QZ = eZ.height) && void 0 !== QZ ? QZ : 0
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3789` → after: `L3746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3746) · [Before (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3789)

```diff
-             transform: `translate(${Ui.x} ${Ui.y}) scale(${Ui.scale})`,
+             transform: `translate(${QZ.x} ${QZ.y}) scale(${QZ.scale})`,
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3796` → after: `L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3753) · [Before (L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3796)

```diff
-                     ui += void 0 === Ri ? `M ${Ui.x1} ${Ui.y}` : Be(Ri.x2, Ri.y, Ui.x1, Ui.y), ui += ` H ${Ui.x2}`
+                     fZ += void 0 === sZ ? `M ${QZ.x1} ${QZ.y}` : xa(sZ.x2, sZ.y, QZ.x1, QZ.y), fZ += ` H ${QZ.x2}`
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3827` → after: `L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3784) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3827)

```diff
-               }, `StudioEventGraphEdge-${ii.fromKey}-${ii.toKey}`)
+               }, `StudioEventGraphEdge-${ZZ.fromKey}-${ZZ.toKey}`)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3858` → after: `L3815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3815) · [Before (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3858)

```diff
-             }, `StudioEventGraphEdgeLabel-${ii.fromKey}-${ii.toKey}`))), null !== Wi && (0, Vi.jsx)("path", {
+             }, `StudioEventGraphEdgeLabel-${ZZ.fromKey}-${ZZ.toKey}`))), null !== GZ && (0, XZ.jsx)("path", {
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3908-L3909` → after: `L3865-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3865-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3865-L3866) · [Before (L3908-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3908-L3909)

```diff
-           } = (0, Xi.H)();
-           return (0, Xe.j)() ? (0, Vi.jsx)(Zu, {
+           } = (0, uZ.J)();
+           return (0, ua.i)() ? (0, XZ.jsx)(Cf, {
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3920` → after: `L3877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3877) · [Before (L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3920)

```diff
-         function eR(ii, ui, Ui) {
+         function as(ZZ, fZ, QZ) {
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3923` → after: `L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3880) · [Before (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3923)

```diff
-               const Ri = null !== (ei = ii.nodesByKey.get(ui.key)) && void 0 !== ei ? ei : ui;
+               const sZ = null !== (aZ = ZZ.nodesByKey.get(fZ.key)) && void 0 !== aZ ? aZ : fZ;
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3936` → after: `L3893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3893) · [Before (L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3936)

```diff
-               const li = null !== (mi = Wi.get(Ri(ei))) && void 0 !== mi ? mi : function(ii, ui, Ui) {
+               const yZ = null !== (pZ = GZ.get(sZ(aZ))) && void 0 !== pZ ? pZ : function(ZZ, fZ, QZ) {
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L3940-L3941` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L3897-L3898) · [Before (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L3940-L3941)

```diff
-                     li = null !== (ei = Ui.nodesByKey.get(ii.fromKey)) && void 0 !== ei ? ei : Wi,
-                     Gi = null !== (Ri = Ui.nodesByKey.get(ii.toKey)) && void 0 !== Ri ? Ri : mi,
+                     yZ = null !== (aZ = QZ.nodesByKey.get(ZZ.fromKey)) && void 0 !== aZ ? aZ : GZ,
+                     rZ = null !== (sZ = QZ.nodesByKey.get(ZZ.toKey)) && void 0 !== sZ ? sZ : pZ,
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4075` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4032) · [Before (L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4075)

```diff
-             Pi = null !== Ui && void 0 !== Ui ? Ui : Si,
+             CZ = null !== QZ && void 0 !== QZ ? QZ : IZ,
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4077` → after: `L4034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4034) · [Before (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4077)

```diff
-             Zi = (Xi = li) < .5 ? 4 * Xi * Xi * Xi : 1 - (-2 * Xi + 2) ** 3 / 2;
+             vZ = (uZ = yZ) < .5 ? 4 * uZ * uZ * uZ : 1 - (-2 * uZ + 2) ** 3 / 2;
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4079` → after: `L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4036) · [Before (L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4079)

```diff
-           const Qi = (0, ei.useMemo)((() => null === ii || null === Wi ? ii : eR(Wi.from, ii, Zi)), [ii, Wi, Zi]),
+           const qZ = (0, aZ.useMemo)((() => null === ZZ || null === GZ ? ZZ : as(GZ.from, ZZ, vZ)), [ZZ, GZ, vZ]),
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4163` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4120) · [Before (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4163)

```diff
-               return null !== (ei = ii.nodes.find((ii => Math.abs(ui - ii.centreX) <= ii.width / 2 && Math.abs(Ui - ii.centreY) <= ii.height / 2))) && void 0 !== ei ? ei : null
+               return null !== (aZ = ZZ.nodes.find((ZZ => Math.abs(fZ - ZZ.centreX) <= ZZ.width / 2 && Math.abs(QZ - ZZ.centreY) <= ZZ.height / 2))) && void 0 !== aZ ? aZ : null
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4165` → after: `L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4122) · [Before (L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4165)

```diff
-             fi = null !== Ei && Ei.key !== (null === si || void 0 === si ? void 0 : si.fromKey) ? Ei : null,
+             tZ = null !== EZ && EZ.key !== (null === nZ || void 0 === nZ ? void 0 : nZ.fromKey) ? EZ : null,
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4177` → after: `L4134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4134) · [Before (L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4177)

```diff
-             yi = `M ${ii} ${ui}${Be(ii,ui,Ni&&null!==fi?fi.centreX-fi.width/2:si.toX,Ni&&null!==fi?fi.centreY:si.toY)}`
+             HZ = `M ${ZZ} ${fZ}${xa(ZZ,fZ,iZ&&null!==tZ?tZ.centreX-tZ.width/2:nZ.toX,iZ&&null!==tZ?tZ.centreY:nZ.toY)}`
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4188` → after: `L4145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4145) · [Before (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4188)

```diff
-                 return null !== (Ui = null === Ri || void 0 === Ri ? void 0 : Ri.toKey) && void 0 !== Ui ? Ui : null
+                 return null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.toKey) && void 0 !== QZ ? QZ : null
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4199` → after: `L4156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4156) · [Before (L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4199)

```diff
-             edgeDraftFromKey: null !== (ui = null === si || void 0 === si ? void 0 : si.fromKey) && void 0 !== ui ? ui : null,
+             edgeDraftFromKey: null !== (fZ = null === nZ || void 0 === nZ ? void 0 : nZ.fromKey) && void 0 !== fZ ? fZ : null,
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4221` → after: `L4178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4178) · [Before (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4221)

```diff
-                 const Ii = null !== (ui = null === (ei = mi.closest("[data-node-key]")) || void 0 === ei ? void 0 : ei.getAttribute("data-node-key")) && void 0 !== ui ? ui : null;
+                 const NZ = null !== (fZ = null === (aZ = pZ.closest("[data-node-key]")) || void 0 === aZ ? void 0 : aZ.getAttribute("data-node-key")) && void 0 !== fZ ? fZ : null;
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4235` → after: `L4192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4192) · [Before (L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4235)

```diff
-                 const vi = null !== (Ri = null === (Wi = mi.closest("[data-edge-index]")) || void 0 === Wi ? void 0 : Wi.getAttribute("data-edge-index")) && void 0 !== Ri ? Ri : null,
+                 const gZ = null !== (sZ = null === (GZ = pZ.closest("[data-edge-index]")) || void 0 === GZ ? void 0 : GZ.getAttribute("data-edge-index")) && void 0 !== sZ ? sZ : null,
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4311` → after: `L4268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4268) · [Before (L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4311)

```diff
-           } = (0, Xi.H)(), si = (0, ei.useMemo)((() => null === Wi || 0 === Wi.nodes.length ? null : Le(Wi)), [Wi]), [ti, Ti] = (0, ei.useState)(null), [qi, gi] = (0, ei.useState)(null), [ri, ki] = (0, ei.useState)({
+           } = (0, uZ.J)(), nZ = (0, aZ.useMemo)((() => null === GZ || 0 === GZ.nodes.length ? null : ja(GZ)), [GZ]), [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(null), [SZ, LZ] = (0, aZ.useState)({
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4314` → after: `L4271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4271) · [Before (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4314)

```diff
-           }), [ji, ni] = (0, ei.useState)(!1), [Hi, Ei] = (0, ei.useState)(null), fi = (0, ei.useRef)(null), Ni = (0, Xe.z)(), yi = IR(si, ri), {
+           }), [eZ, MZ] = (0, aZ.useState)(!1), [dZ, EZ] = (0, aZ.useState)(null), tZ = (0, aZ.useRef)(null), iZ = (0, ua.A)(), HZ = Ns(nZ, SZ), {
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4380` → after: `L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4337) · [Before (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4380)

```diff
-                     (0, Qe.e)(fi.current)
+                     (0, qa.d)(tZ.current)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4415` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4372) · [Before (L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4415)

```diff
-           const Li = ji ? Zi : void 0;
+           const xZ = eZ ? vZ : void 0;
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4420` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4377) · [Before (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4420)

```diff
-               children: [(0, Vi.jsx)(Oi.e, {
+               children: [(0, XZ.jsx)(JZ.d, {
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4441` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4398) · [Before (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4441)

```diff
-                 children: ji ? Di : Pi
+                 children: eZ ? KZ : CZ
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4473` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4430) · [Before (L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4473)

```diff
-           return ii.nodes.length < Pe.l && !zR(ui) && !ii.nodes.some((ii => se(ii, ui)))
+           return ZZ.nodes.length < Ca.k && !zs(fZ) && !ZZ.nodes.some((ZZ => na(ZZ, fZ)))
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4530` → after: `L4487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4487) · [Before (L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4530)

```diff
-           } = "object" === typeof ei && null !== ei ? ei : {};
+           } = "object" === typeof aZ && null !== aZ ? aZ : {};
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4553` → after: `L4510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4510) · [Before (L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4553)

```diff
-             } = "object" === typeof vi && null !== vi ? vi : {}, Ri = OR(ii), Wi = OR(ei);
+             } = "object" === typeof gZ && null !== gZ ? gZ : {}, sZ = cs(ZZ), GZ = cs(aZ);
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4568-L4570` → after: `L4525-L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4525-L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4525-L4527) · [Before (L4568-L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4568-L4570)

```diff
-           return mi.length > Pe.l || Gi.length > Pe.e ? Ui(ui("studioEventFlow:importTooLarge", {
-             maxNodes: Pe.l,
-             maxEdges: Pe.e
+           return pZ.length > Ca.k || rZ.length > Ca.f ? QZ(fZ("studioEventFlow:importTooLarge", {
+             maxNodes: Ca.k,
+             maxEdges: Ca.f
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4687` → after: `L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4644) · [Before (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4687)

```diff
-           const ui = ("" === ii.event_value ? ii.event_type : `${ii.event_type}_${ii.event_value}`).toLowerCase().replace(/[\s-]+/g, "_"),
+           const fZ = ("" === ZZ.event_value ? ZZ.event_type : `${ZZ.event_type}_${ZZ.event_value}`).toLowerCase().replace(/[\s-]+/g, "_"),
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4710` → after: `L4667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4667) · [Before (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4710)

```diff
-           return Math.max(0, null !== (ei = null === (Ri = ii[ui]) || void 0 === Ri ? void 0 : Ri[Ui]) && void 0 !== ei ? ei : 0)
+           return Math.max(0, null !== (aZ = null === (sZ = ZZ[fZ]) || void 0 === sZ ? void 0 : sZ[QZ]) && void 0 !== aZ ? aZ : 0)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4770-L4773` → after: `L4727-L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4727-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4727-L4730) · [Before (L4770-L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4770-L4773)

```diff
-             Wi = ei.map(Pe.o),
-             mi = (0, Pe.p)(Wi, Ri.map((ii => ({
-               fromKey: (0, Pe.o)(ii.from),
-               toKey: (0, Pe.o)(ii.to)
+             GZ = aZ.map(Ca.l),
+             pZ = (0, Ca.o)(GZ, sZ.map((ZZ => ({
+               fromKey: (0, Ca.l)(ZZ.from),
+               toKey: (0, Ca.l)(ZZ.to)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4784` → after: `L4741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4741) · [Before (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4784)

```diff
-             resultKeys: Wi.map((ii => `${li}|${mi.get(ii)}`))
+             resultKeys: GZ.map((ZZ => `${yZ}|${pZ.get(ZZ)}`))
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4807` → after: `L4764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4764) · [Before (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4807)

```diff
-           return Array.from(ui.keys()).every((ii => Ui.has(ii))) ? ui : new Map(Array.from(ui).filter((ii => {
+           return Array.from(fZ.keys()).every((ZZ => QZ.has(ZZ))) ? fZ : new Map(Array.from(fZ).filter((ZZ => {
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4833` → after: `L4790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4790) · [Before (L4833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4833)

```diff
-             return ui.size > 1 ? `${ii.game_category_id} / ${Ui}` : Ui
+             return fZ.size > 1 ? `${ZZ.game_category_id} / ${QZ}` : QZ
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4839` → after: `L4796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4796) · [Before (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4839)

```diff
-             const Ui = ui.get((0, Pe.o)(ii));
+             const QZ = fZ.get((0, Ca.l)(ZZ));
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4847` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4804) · [Before (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4847)

```diff
-               edgeCounts: null !== (ui = null === (ei = Ui(ii.to)) || void 0 === ei ? void 0 : ei.incomingEdges.get((0, Pe.o)(ii.from))) && void 0 !== ui ? ui : null
+               edgeCounts: null !== (fZ = null === (aZ = QZ(ZZ.to)) || void 0 === aZ ? void 0 : aZ.incomingEdges.get((0, Ca.l)(ZZ.from))) && void 0 !== fZ ? fZ : null
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4863` → after: `L4820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4820) · [Before (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4863)

```diff
-           const Ui = (ii, ui) => null !== ui && Object.hasOwn(ii, ui) ? ui : Object.keys(ii).sort()[0];
+           const QZ = (ZZ, fZ) => null !== fZ && Object.hasOwn(ZZ, fZ) ? fZ : Object.keys(ZZ).sort()[0];
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4887` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4844) · [Before (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4887)

```diff
-           return void 0 !== Wi ? Wi : Ui && null !== ui ? {
+           return void 0 !== GZ ? GZ : QZ && null !== fZ ? {
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4890` → after: `L4847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4847) · [Before (L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4890)

```diff
-           } : null !== (Ri = ii[0]) && void 0 !== Ri ? Ri : null
+           } : null !== (sZ = ZZ[0]) && void 0 !== sZ ? sZ : null
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4902` → after: `L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4859) · [Before (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4902)

```diff
-             TE: vi,
+             qP: gZ,
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4909` → after: `L4866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4866) · [Before (L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4909)

```diff
-           } = (0, Xi.H)(), Qi = Zi("general:default"), zi = (0, ei.useCallback)((ii => "" === ii ? Qi : ii), [Qi]), Yi = (0, ei.useCallback)((ii => KR(ii, Zi)), [Zi]);
+           } = (0, uZ.J)(), qZ = vZ("general:default"), zZ = (0, aZ.useCallback)((ZZ => "" === ZZ ? qZ : ZZ), [qZ]), hZ = (0, aZ.useCallback)((ZZ => Vs(ZZ, vZ)), [vZ]);
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4922` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4879) · [Before (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4922)

```diff
-             qi = null === Ti ? null : null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri[Ti.value]) && void 0 !== ui ? ui : null,
+             AZ = null === bZ ? null : null !== (fZ = null === sZ || void 0 === sZ ? void 0 : sZ[bZ.value]) && void 0 !== fZ ? fZ : null,
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4925` → after: `L4882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4882) · [Before (L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4925)

```diff
-             ki = null === ri ? null : null !== (Ui = null === qi || void 0 === qi ? void 0 : qi[ri.value]) && void 0 !== Ui ? Ui : null,
+             LZ = null === SZ ? null : null !== (QZ = null === AZ || void 0 === AZ ? void 0 : AZ[SZ.value]) && void 0 !== QZ ? QZ : null,
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4941` → after: `L4898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4898) · [Before (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4941)

```diff
-           const Ni = ii => (0, Vi.jsx)(ai.i, {
+           const iZ = ZZ => (0, XZ.jsx)(YZ.h, {
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4954` → after: `L4911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4911) · [Before (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4954)

```diff
-             children: [Ni((0, Vi.jsx)(uu.e, {
+             children: [iZ((0, XZ.jsx)(BZ.c, {
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4968` → after: `L4925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4925) · [Before (L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4968)

```diff
-             })), fi(gi, di.eventType, Oi) && Ni((0, Vi.jsx)(uu.e, {
+             })), tZ(WZ, oZ.eventType, JZ) && iZ((0, XZ.jsx)(BZ.c, {
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4979` → after: `L4936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4936) · [Before (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L4979)

```diff
-             })), fi(ji, di.eventValue, li) && (0, Vi.jsx)(uu.e, {
+             })), tZ(eZ, oZ.eventValue, yZ) && (0, XZ.jsx)(BZ.c, {
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5040` → after: `L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L4997) · [Before (L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5040)

```diff
-           } = (0, Xi.H)(), {
+           } = (0, uZ.J)(), {
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5071` → after: `L5028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5028) · [Before (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5071)

```diff
-                   zi.current = ii.countsVersion, Ii((ii => HR(Xi.current, new Map([...Ui ? ii : [], ...ui]))))
+                   zZ.current = ZZ.countsVersion, NZ((ZZ => ts(uZ.current, new Map([...QZ ? ZZ : [], ...fZ]))))
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5137` → after: `L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5094) · [Before (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5137)

```diff
-               TE: ii => {
+               qP: ZZ => {
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5147` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5104) · [Before (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5147)

```diff
-             Ei = Ii.nodes.length >= Pe.l,
+             EZ = NZ.nodes.length >= Ca.k,
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5153` → after: `L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5110) · [Before (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5153)

```diff
-                     maxNodes: Pe.l
+                     maxNodes: Ca.k
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5186` → after: `L5143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5143) · [Before (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5186)

```diff
-                           edges: ui.slice(0, Pe.e)
+                           edges: fZ.slice(0, Ca.f)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5251` → after: `L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5208) · [Before (L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5251)

```diff
-                 const Ri = Zi(ui >= MR ? ei : Ui, {
+                 const sZ = vZ(fZ >= ms ? aZ : QZ, {
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5254` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5211) · [Before (L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5254)

```diff
-                 return ui < bR ? Ri : `${Ri} ${Zi("studioEventFlow:uncertain",{error:JR(ui)})}`
+                 return fZ < ls ? sZ : `${sZ} ${vZ("studioEventFlow:uncertain",{error:xs(fZ)})}`
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5259-L5260` → after: `L5216-L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5216-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5216-L5217) · [Before (L5259-L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5259-L5260)

```diff
-                   const ui = ((ii, ui) => `${ui>=MR?"~":""}${(0,Gi.Q)(ii)}`)(ii.playerCount, ii.relativeError);
-                   return null === ii.medianFirstPlaytimeMs ? ui : `${ui} \xb7 ${(0,lu.s)(ii.medianFirstPlaytimeMs)}`
+                   const fZ = ((ZZ, fZ) => `${fZ>=ms?"~":""}${(0,rZ.M)(ZZ)}`)(ZZ.playerCount, ZZ.relativeError);
+                   return null === ZZ.medianFirstPlaytimeMs ? fZ : `${fZ} \xb7 ${(0,Gf.v)(ZZ.medianFirstPlaytimeMs)}`
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5265` → after: `L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5222) · [Before (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5265)

```diff
-                   return null === ui.medianFirstPlaytimeMs ? ei : `${ei} ${Zi("studioEventFlow:nodeTime",{time:(0,lu.s)(ui.medianFirstPlaytimeMs)})}`
+                   return null === fZ.medianFirstPlaytimeMs ? aZ : `${aZ} ${vZ("studioEventFlow:nodeTime",{time:(0,Gf.v)(fZ.medianFirstPlaytimeMs)})}`
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5267` → after: `L5224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5224) · [Before (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5267)

```diff
-                 edgeLabel: ii => null === ii ? "\u2026" : null === ii.medianDeltaMs ? "\u2013" : (0, lu.s)(ii.medianDeltaMs),
+                 edgeLabel: ZZ => null === ZZ ? "\u2026" : null === ZZ.medianDeltaMs ? "\u2013" : (0, Gf.v)(ZZ.medianDeltaMs),
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5271` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5228) · [Before (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5271)

```diff
-                   return null !== Ui && !Ui.isStale && Ui.playerCount > 0 && (ei = `${ei} ${Zi("studioEventFlow:edgeShare",{share:JR(ui.playerCount/Ui.playerCount)})}`), null === ui.medianDeltaMs ? ei : `${ei} ${Zi("studioEventFlow:edgeTime",{time:(0,lu.s)(ui.medianDeltaMs)})}`
+                   return null !== QZ && !QZ.isStale && QZ.playerCount > 0 && (aZ = `${aZ} ${vZ("studioEventFlow:edgeShare",{share:xs(fZ.playerCount/QZ.playerCount)})}`), null === fZ.medianDeltaMs ? aZ : `${aZ} ${vZ("studioEventFlow:edgeTime",{time:(0,Gf.v)(fZ.medianDeltaMs)})}`
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5279` → after: `L5236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5236) · [Before (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5279)

```diff
-                   return null !== (Ui = ui.get((0, Pe.o)(ii))) && void 0 !== Ui ? Ui : null
+                   return null !== (QZ = fZ.get((0, Ca.l)(ZZ))) && void 0 !== QZ ? QZ : null
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5295` → after: `L5252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5252) · [Before (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5295)

```diff
-                       mi = null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.incomingEdges.get((0, Pe.o)(ii.from))) && void 0 !== ui ? ui : null;
+                       pZ = null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.incomingEdges.get((0, Ca.l)(ZZ.from))) && void 0 !== fZ ? fZ : null;
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5298` → after: `L5255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5255) · [Before (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5298)

```diff
-                       value: null !== (Ri = null === mi || void 0 === mi ? void 0 : mi.playerCount) && void 0 !== Ri ? Ri : null,
+                       value: null !== (sZ = null === pZ || void 0 === pZ ? void 0 : pZ.playerCount) && void 0 !== sZ ? sZ : null,
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5306` → after: `L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5263) · [Before (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5306)

```diff
-               return null === Di ? ii : {
+               return null === KZ ? ZZ : {
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5317` → after: `L5274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5274) · [Before (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5317)

```diff
-             status: (0, le.e)(Wi),
+             status: (0, ya.d)(GZ),
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5323` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5280) · [Before (L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5323)

```diff
-                   children: [(0, Vi.jsx)(Ze.d, {
+                   children: [(0, XZ.jsx)(va.c, {
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5336` → after: `L5293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5293) · [Before (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5336)

```diff
-                 children: [(0, Vi.jsx)(Oi.e, {
+                 children: [(0, XZ.jsx)(JZ.d, {
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5341` → after: `L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5298) · [Before (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5341)

```diff
-                 children: [(0, Vi.jsx)(Oi.e, {
+                 children: [(0, XZ.jsx)(JZ.d, {
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5347` → after: `L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5304) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5347)

```diff
-                   children: [(0, Vi.jsx)(Oi.e, {
+                   children: [(0, XZ.jsx)(JZ.d, {
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5363` → after: `L5320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5320) · [Before (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5363)

```diff
-               }), `${ui} event flow.json`)
+               }), `${fZ} event flow.json`)
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5378` → after: `L5335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5335) · [Before (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5378)

```diff
-                     return [Ui(ei.from), Ui(ei.to), null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.medianDeltaMs) && void 0 !== ui ? ui : null, mi]
+                     return [QZ(aZ.from), QZ(aZ.to), null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.medianDeltaMs) && void 0 !== fZ ? fZ : null, pZ]
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5390` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5347) · [Before (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5390)

```diff
-                 return ii.edges.length >= Pe.e ? ii : {
+                 return ZZ.edges.length >= Ca.f ? ZZ : {
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5442` → after: `L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5399) · [Before (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5442)

```diff
-             if (Math.abs(ui) >= Ui) return `${Number((ui/ei).toPrecision(3)).toLocaleString("en-GB")}${Ri}`;
+             if (Math.abs(fZ) >= QZ) return `${Number((fZ/aZ).toPrecision(3)).toLocaleString("en-GB")}${sZ}`;
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5449` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5406) · [Before (L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5449)

```diff
-           return ui >= 60 ? `${ii} min-${ui/60} h` : `${ii}-${ui} min`
+           return fZ >= 60 ? `${ZZ} min-${fZ/60} h` : `${ZZ}-${fZ} min`
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5458` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5415) · [Before (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5458)

```diff
-           return `${ii} / ${""===ui?Ui:ui}`
+           return `${ZZ} / ${""===fZ?QZ:fZ}`
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5468` → after: `L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5425) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5468)

```diff
-           if (void 0 !== ui) return (0, lu.D)(ui, uW);
+           if (void 0 !== fZ) return (0, Gf.H)(fZ, sG);
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5474` → after: `L5431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5431) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5474)

```diff
-           return (0, lu.H)(ei, uW, !0) + (Ui ? lW : 0)
+           return (0, Gf.L)(aZ, sG, !0) + (QZ ? gG : 0)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5511` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5468) · [Before (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5511)

```diff
-           return (0, Vi.jsxs)(su.e, {
+           return (0, XZ.jsxs)(hf.d, {
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5528` → after: `L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5485) · [Before (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5528)

```diff
-           } = (0, Xi.H)();
+           } = (0, uZ.J)();
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5534` → after: `L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5491) · [Before (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5534)

```diff
-         var PW = Ui(9548);
+         var uG = QZ(9790);
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5560` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5517) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5560)

```diff
-           } = (0, Xi.H)();
+           } = (0, uZ.J)();
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5575` → after: `L5532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5532) · [Before (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5575)

```diff
-           return [null !== (ui = null === ii || void 0 === ii ? void 0 : ii.median) && void 0 !== ui ? ui : null, null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.p25) && void 0 !== Ui ? Ui : null, null !== (ei = null === ii || void 0 === ii ? void 0 : ii.p75) && void 0  … [truncated]
+           return [null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.median) && void 0 !== fZ ? fZ : null, null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.p25) && void 0 !== QZ ? QZ : null, null !== (aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.p75) && void 0  … [truncated]
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5586-L5587` → after: `L5543-L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5543-L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5543-L5544) · [Before (L5586-L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5586-L5587)

```diff
-               li = null !== (Ui = [...XW].reverse().find((ii => ii <= Ri))) && void 0 !== Ui ? Ui : 0,
-               Gi = null !== (ei = XW.find((ii => ii >= Wi))) && void 0 !== ei ? ei : Wi;
+               yZ = null !== (QZ = [...hG].reverse().find((ZZ => ZZ <= sZ))) && void 0 !== QZ ? QZ : 0,
+               rZ = null !== (aZ = hG.find((ZZ => ZZ >= GZ))) && void 0 !== aZ ? aZ : GZ;
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5607` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5564) · [Before (L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5607)

```diff
-           } = (0, Xi.H)(), mi = [{
+           } = (0, uZ.J)(), pZ = [{
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5637` → after: `L5594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5594) · [Before (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5637)

```diff
-           } = (0, Xi.H)(), li = Ui.length - 1, Gi = Ui.map(((ii, ui) => {
+           } = (0, uZ.J)(), yZ = QZ.length - 1, rZ = QZ.map(((ZZ, fZ) => {
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5650` → after: `L5607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5607) · [Before (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5650)

```diff
-               partialWhisker: Ii ? Gi : null,
+               partialWhisker: NZ ? rZ : null,
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5654` → after: `L5611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5611) · [Before (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5654)

```diff
-           return (0, Vi.jsx)(Ai.b, {
+           return (0, XZ.jsx)(OZ.e, {
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5657` → after: `L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5614) · [Before (L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5657)

```diff
-             children: (0, Vi.jsxs)(Mi.b, {
+             children: (0, XZ.jsxs)(FZ.e, {
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5665` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5622) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5665)

```diff
-               }), (0, Vi.jsx)(Ji.e, {
+               }), (0, XZ.jsx)(RZ.b, {
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5668` → after: `L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5625) · [Before (L5668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5668)

```diff
-                 xS: {
+                 oC: {
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5675` → after: `L5632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5632) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5675)

```diff
-                 xS: {
+                 oC: {
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5682` → after: `L5639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5639) · [Before (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5682)

```diff
-               }), (0, Vi.jsx)(Bi.c, {
+               }), (0, XZ.jsx)(lZ.e, {
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5704` → after: `L5661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5661) · [Before (L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5704)

```diff
-               }), (0, Vi.jsx)(Li.c, {
+               }), (0, XZ.jsx)(xZ.e, {
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5712` → after: `L5669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5669) · [Before (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5712)

```diff
-               }), (0, Vi.jsx)(Li.c, {
+               }), (0, XZ.jsx)(xZ.e, {
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5745` → after: `L5702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5702) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5745)

```diff
-                 children: (0, Vi.jsx)(PW.e, {
+                 children: (0, XZ.jsx)(uG.c, {
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5768` → after: `L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5725) · [Before (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5768)

```diff
-                 children: (0, Vi.jsx)(PW.e, {
+                 children: (0, XZ.jsx)(uG.c, {
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5794` → after: `L5751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5751) · [Before (L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5794)

```diff
-           } = (0, Xi.H)(), [Gi, Ii] = (0, ei.useState)("minute"), vi = sW(Ri), {
+           } = (0, uZ.J)(), [rZ, NZ] = (0, aZ.useState)("minute"), gZ = bG(sZ), {
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5853` → after: `L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5810) · [Before (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5853)

```diff
-                 children: [(0, Vi.jsx)(Ze.d, {
+                 children: [(0, XZ.jsx)(va.c, {
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5891` → after: `L5848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5848) · [Before (L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5891)

```diff
-           return jW(ii, 10 * ii).find((Ui => ui ? Ui >= ii : Ui > ii))
+           return EG(ZZ, 10 * ZZ).find((QZ => fZ ? QZ >= ZZ : QZ > ZZ))
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5912` → after: `L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5869) · [Before (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5912)

```diff
-           } = (0, Xi.H)(), {
+           } = (0, uZ.J)(), {
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5915` → after: `L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5872) · [Before (L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5915)

```diff
-           } = (0, Qi.d)(), Ii = Wi ? "latest" : "total", vi = (0, le.g)((() => xi.d.getGameEventValueSpread(li, {
+           } = (0, qZ.d)(), NZ = GZ ? "latest" : "total", gZ = (0, ya.h)((() => DZ.d.getGameEventValueSpread(yZ, {
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5921-L5922` → after: `L5878-L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5878-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5878-L5879) · [Before (L5921-L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5921-L5922)

```diff
-           })), [Ui, ei.gameCategory, ei.eventType, ei.eventValue, Ii], !Gi, "Failed to load game event value spread"), Si = "loaded" === vi.status ? vi.data : null, Pi = (null !== (ui = null === Si || void 0 === Si ? void 0 : Si.bins) && void 0 !== ui ? ui : []).map(((ii, ui) =>  … [truncated]
-             let Ui = `${uW(ii.from)} \u2013 ${uW(ii.to)}`;
+           })), [QZ, aZ.gameCategory, aZ.eventType, aZ.eventValue, NZ], !rZ, "Failed to load game event value spread"), IZ = "loaded" === gZ.status ? gZ.data : null, CZ = (null !== (fZ = null === IZ || void 0 === IZ ? void 0 : IZ.bins) && void 0 !== fZ ? fZ : []).map(((ZZ, fZ) =>  … [truncated]
+             let QZ = `${sG(ZZ.from)} \u2013 ${sG(ZZ.to)}`;
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5945` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5902) · [Before (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5945)

```diff
-           })), void 0 !== Di && (zi += ` ${mi("studioEventValues:spreadTop",{from:uW(Di.from),to:uW(Di.to)})}`);
+           })), void 0 !== KZ && (zZ += ` ${pZ("studioEventValues:spreadTop",{from:sG(KZ.from),to:sG(KZ.to)})}`);
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5955` → after: `L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5912) · [Before (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5955)

```diff
-             status: (0, le.e)(vi),
+             status: (0, ya.d)(gZ),
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5963` → after: `L5920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5920) · [Before (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5963)

```diff
-             children: null !== Si && (0, Vi.jsx)(Ai.b, {
+             children: null !== IZ && (0, XZ.jsx)(OZ.e, {
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5980` → after: `L5937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5937) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5980)

```diff
-                 }), (0, Vi.jsx)(Ji.e, {
+                 }), (0, XZ.jsx)(RZ.b, {
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5984` → after: `L5941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5941) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5984)

```diff
-                   xS: {
+                   oC: {
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5989` → after: `L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5946) · [Before (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5989)

```diff
-                     return null !== (ui = null === (Ui = Pi[ii]) || void 0 === Ui ? void 0 : Ui.label) && void 0 !== ui ? ui : ""
+                     return null !== (fZ = null === (QZ = CZ[ZZ]) || void 0 === QZ ? void 0 : QZ.label) && void 0 !== fZ ? fZ : ""
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L5994` → after: `L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5951) · [Before (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L5994)

```diff
-                   xS: {
+                   oC: {
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6001` → after: `L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5958) · [Before (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6001)

```diff
-                 }), (0, Vi.jsx)(Bi.c, {
+                 }), (0, XZ.jsx)(lZ.e, {
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6029` → after: `L5986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR5986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L5986) · [Before (L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6029)

```diff
-                   children: Pi.map((ii => (0, Vi.jsx)(Ru.d, {
+                   children: CZ.map((ZZ => (0, XZ.jsx)(Qf.e, {
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6087` → after: `L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6044) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6087)

```diff
-           } = (0, Xi.H)(), Gi = function(ii, ui) {
+           } = (0, uZ.J)(), rZ = function(ZZ, fZ) {
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6111` → after: `L6068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6068) · [Before (L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6111)

```diff
-                 ...(0, si.cb)(),
+                 ...(0, nZ.db)(),
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6123` → after: `L6080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6080) · [Before (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6123)

```diff
-               }, (0, Vi.jsx)(Oi.e, {
+               }, (0, XZ.jsx)(JZ.d, {
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6179` → after: `L6136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6136) · [Before (L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6179)

```diff
-           } = (0, Xi.H)(), Ri = fW(ui, Ui);
+           } = (0, uZ.J)(), sZ = UG(fZ, QZ);
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6184` → after: `L6141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6141) · [Before (L6184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6184)

```diff
-               children: [(0, Vi.jsx)(Oi.e, {
+               children: [(0, XZ.jsx)(JZ.d, {
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6212` → after: `L6169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6169) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6212)

```diff
-           return (0, Vi.jsx)(Ai.b, {
+           return (0, XZ.jsx)(OZ.e, {
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6215` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6172) · [Before (L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6215)

```diff
-             children: (0, Vi.jsxs)(Mi.b, {
+             children: (0, XZ.jsxs)(FZ.e, {
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6223` → after: `L6180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6180) · [Before (L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6223)

```diff
-               }), (0, Vi.jsx)(Ji.e, {
+               }), (0, XZ.jsx)(RZ.b, {
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6226` → after: `L6183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6183) · [Before (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6226)

```diff
-                 xS: {
+                 oC: {
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6233` → after: `L6190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6190) · [Before (L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6233)

```diff
-                 xS: {
+                 oC: {
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6238` → after: `L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6195) · [Before (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6238)

```diff
-               }), (0, Vi.jsx)(Bi.c, {
+               }), (0, XZ.jsx)(lZ.e, {
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6296` → after: `L6253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6253) · [Before (L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6296)

```diff
-           } = (0, Xi.H)(), [Ii, vi] = (0, ei.useState)(!1), Si = SW(Ri), Pi = sW(li), Di = Ui.byDay.length - 1, Zi = Ui.byDay.map(((ii, ui) => ({
+           } = (0, uZ.J)(), [NZ, gZ] = (0, aZ.useState)(!1), IZ = vG(sZ), CZ = bG(yZ), KZ = QZ.byDay.length - 1, vZ = QZ.byDay.map(((ZZ, fZ) => ({
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6325` → after: `L6282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6282) · [Before (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6325)

```diff
-             return Ri.reduce(((ii, ui) => ii + (null !== ui && void 0 !== ui ? ui : 0)), 0) / Ri.length
+             return sZ.reduce(((ZZ, fZ) => ZZ + (null !== fZ && void 0 !== fZ ? fZ : 0)), 0) / sZ.length
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6328` → after: `L6285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6285) · [Before (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6328)

```diff
-             value: uW(null !== (ui = gi[Di]) && void 0 !== ui ? ui : 0)
+             value: sG(null !== (fZ = WZ[KZ]) && void 0 !== fZ ? fZ : 0)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6347` → after: `L6304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6304) · [Before (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6347)

```diff
-               return [vu(ii, "1d"), ...tW(null !== (ei = Ui.byDay[ui]) && void 0 !== ei ? ei : null)]
+               return [rf(ZZ, "1d"), ...WG(null !== (aZ = QZ.byDay[fZ]) && void 0 !== aZ ? aZ : null)]
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6388-L6389` → after: `L6345-L6346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6345-L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6345-L6346) · [Before (L6388-L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6388-L6389)

```diff
-         var xW = Ui(9783),
-           aW = Ui(8201);
+         var TG = QZ(10036),
+           RG = QZ(8460);
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6392` → after: `L6349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6349) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6392)

```diff
-           for (const ei of Object.values(null !== ui && void 0 !== ui ? ui : {}))
+           for (const aZ of Object.values(null !== fZ && void 0 !== fZ ? fZ : {}))
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6395` → after: `L6352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6352) · [Before (L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6395)

```diff
-               const ei = null !== (Ui = ii.get(ui)) && void 0 !== Ui ? Ui : new Set;
+               const aZ = null !== (QZ = ZZ.get(fZ)) && void 0 !== QZ ? QZ : new Set;
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6409` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6366) · [Before (L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6409)

```diff
-               const ii = null !== (Ui = ui.get(ei.eventType)) && void 0 !== Ui ? Ui : new Set;
+               const ZZ = null !== (QZ = fZ.get(aZ.eventType)) && void 0 !== QZ ? QZ : new Set;
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6415` → after: `L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6372) · [Before (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6415)

```diff
-               const mi = null !== (Ui = Ri.get(ei)) && void 0 !== Ui ? Ui : new Set;
+               const pZ = null !== (QZ = sZ.get(aZ)) && void 0 !== QZ ? QZ : new Set;
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6436` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6393) · [Before (L6436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6436)

```diff
-           wW = new RegExp(`^${JW}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${JW}\\d|(?:and|or|,)\\s*${JW}\\d+${JW}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
+           jG = new RegExp(`^${wG}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${wG}\\d|(?:and|or|,)\\s*${wG}\\d+${wG}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6442` → after: `L6399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6399) · [Before (L6442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6442)

```diff
-           const Ri = (0, xW.f)(Ui),
+           const sZ = (0, TG.e)(QZ),
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6446-L6448` → after: `L6403-L6405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6403-L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6403-L6405) · [Before (L6446-L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6446-L6448)

```diff
-             Gi = new RegExp(`${(0,xW.f)(ui)}${JW}${mi}${JW}${Ri}${bW}`, li),
-             Ii = (0, aW.j)("\\w-"),
-             vi = (0, aW.d)(ii, Gi, Ii),
+             rZ = new RegExp(`${(0,TG.e)(fZ)}${wG}${pZ}${wG}${sZ}${xG}`, yZ),
+             NZ = (0, RG.k)("\\w-"),
+             gZ = (0, RG.h)(ZZ, rZ, NZ),
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6450` → after: `L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6407) · [Before (L6450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6450)

```diff
-           return void 0 !== Si && Si !== Wi && vi.push(...(0, aW.d)(ii, new RegExp(`${Si}s?${JW}\\s+${JW}${Ri}${bW}`, "gi"), Ii)), /[A-Za-z]/.test(Ui) && vi.push(...ii.matchAll(new RegExp(`[\`'"\u201c\u2018]${Ri}[\`'"\u201d\u2019]`, "gi"))),
+           return void 0 !== IZ && IZ !== GZ && gZ.push(...(0, RG.h)(ZZ, new RegExp(`${IZ}s?${wG}\\s+${wG}${sZ}${xG}`, "gi"), NZ)), /[A-Za-z]/.test(QZ) && gZ.push(...ZZ.matchAll(new RegExp(`[\`'"\u201c\u2018]${sZ}[\`'"\u201d\u2019]`, "gi"))),
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6453` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6410) · [Before (L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6453)

```diff
-             }(Ui) && vi.push(...(0, aW.d)(ii, new RegExp(`${Ri}${bW}`, "gi"), Ii)), vi
+             }(QZ) && gZ.push(...(0, RG.h)(ZZ, new RegExp(`${sZ}${xG}`, "gi"), NZ)), gZ
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6458` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6415) · [Before (L6458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6458)

```diff
-           const Wi = (null !== (ei = null === Ui || void 0 === Ui || null === (Ri = Ui.events.find((ii => ii.eventType === ui))) || void 0 === Ri ? void 0 : Ri.values) && void 0 !== ei ? ei : []).filter((Ui => LW(ii, ui, Ui).length > 0));
+           const GZ = (null !== (aZ = null === QZ || void 0 === QZ || null === (sZ = QZ.events.find((ZZ => ZZ.eventType === fZ))) || void 0 === sZ ? void 0 : sZ.values) && void 0 !== aZ ? aZ : []).filter((QZ => fp(ZZ, fZ, QZ).length > 0));
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6462` → after: `L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6419) · [Before (L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6462)

```diff
-             const ei = null !== (Ui = ui.index) && void 0 !== Ui ? Ui : 0;
+             const aZ = null !== (QZ = fZ.index) && void 0 !== QZ ? QZ : 0;
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6475` → after: `L6432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6432) · [Before (L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6475)

```diff
-             return (null !== (Ri = null === ei || void 0 === ei ? void 0 : ei.heatmaps) && void 0 !== Ri ? Ri : []).some((ei => ei.gameCategory === ii && ei.eventType === ui && ei.values.includes(Ui)))
+             return (null !== (sZ = null === aZ || void 0 === aZ ? void 0 : aZ.heatmaps) && void 0 !== sZ ? sZ : []).some((aZ => aZ.gameCategory === ZZ && aZ.eventType === fZ && aZ.values.includes(QZ)))
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6477` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6434) · [Before (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6477)

```diff
-           return Wi ? ii : {
+           return GZ ? ZZ : {
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6487` → after: `L6444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6444) · [Before (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6487)

```diff
-           return null !== ii.gameCategory ? ei(ii.gameCategory) ? ii.gameCategory : null : null === ii.eventType ? null : ei(Pe.b) ? Pe.b : null !== (Ui = Object.keys(ui).sort().find(ei)) && void 0 !== Ui ? Ui : null
+           return null !== ZZ.gameCategory ? aZ(ZZ.gameCategory) ? ZZ.gameCategory : null : null === ZZ.eventType ? null : aZ(Ca.b) ? Ca.b : null !== (QZ = Object.keys(fZ).sort().find(aZ)) && void 0 !== QZ ? QZ : null
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6493` → after: `L6450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6450) · [Before (L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6493)

```diff
-             ei = (null !== ui && void 0 !== ui ? ui : []).filter((ii => null !== Ui && ii.eventTypes.includes(Ui)));
+             aZ = (null !== fZ && void 0 !== fZ ? fZ : []).filter((ZZ => null !== QZ && ZZ.eventTypes.includes(QZ)));
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6503` → after: `L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6460) · [Before (L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6503)

```diff
-           return `${function(ii){let ui=0;for(const Ui of ii.matchAll(Rm))ui=Ui.index+Ui[0].length;return ii.slice(ui)}(ii.trimEnd())} ${Ui?"":function(ii){const ui=ii.search(/[.!?](?=\s|$)|\n/);return-1===ui?ii:ii.slice(0,ui)}(ui)}`
+           return `${function(ZZ){let fZ=0;for(const QZ of ZZ.matchAll(yp))fZ=QZ.index+QZ[0].length;return ZZ.slice(fZ)}(ZZ.trimEnd())} ${QZ?"":function(ZZ){const fZ=ZZ.search(/[.!?](?=\s|$)|\n/);return-1===fZ?ZZ:ZZ.slice(0,fZ)}(fZ)}`
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6508` → after: `L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6465) · [Before (L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6508)

```diff
-           return (0, aW.d)(ii, new RegExp(`${ui}(?![\\w-])${ei}`, Ui), (0, aW.j)("\\w-")).length > 0
+           return (0, RG.h)(ZZ, new RegExp(`${fZ}(?![\\w-])${aZ}`, QZ), (0, RG.k)("\\w-")).length > 0
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6513` → after: `L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6470) · [Before (L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6513)

```diff
-             return mm(ii, (0, xW.f)(ui), "i")
+             return Np(ZZ, (0, TG.e)(fZ), "i")
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6517-L6518` → after: `L6474-L6475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6474-L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6474-L6475) · [Before (L6517-L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6517-L6518)

```diff
-             const Ui = (0, xW.f)(ui);
-             return !(![...ii.matchAll(/`([^`\n]+)`/g)].some((ii => new RegExp(`^\\s*${Ui}(?::\\s*\\S.*| \\d+)?\\s*$`).test(ii[1]))) && !new RegExp(`["'\u201c\u2018]${Ui}["'\u201d\u2019]`).test(ii)) || !(! function(ii) {
+             const QZ = (0, TG.e)(fZ);
+             return !(![...ZZ.matchAll(/`([^`\n]+)`/g)].some((ZZ => new RegExp(`^\\s*${QZ}(?::\\s*\\S.*| \\d+)?\\s*$`).test(ZZ[1]))) && !new RegExp(`["'\u201c\u2018]${QZ}["'\u201d\u2019]`).test(ZZ)) || !(! function(ZZ) {
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6520` → after: `L6477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6477) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6520)

```diff
-             }(ui) || !mm(ii, Ui, "")) || mm(ii, Ui, "i", "(?:\\s+\\d|:\\s*\\w|\\s+events?\\b)") || new RegExp(`\\bevents?\\s+${Ui}(?![\\w-])`, "i").test(ii)
+             }(fZ) || !Np(ZZ, QZ, "")) || Np(ZZ, QZ, "i", "(?:\\s+\\d|:\\s*\\w|\\s+events?\\b)") || new RegExp(`\\bevents?\\s+${QZ}(?![\\w-])`, "i").test(ZZ)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6530` → after: `L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6487) · [Before (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6530)

```diff
-             li = `${ii.slice(ii.lastIndexOf("\n")+1)} ${ui.split("\n")[0]}`,
+             yZ = `${ZZ.slice(ZZ.lastIndexOf("\n")+1)} ${fZ.split("\n")[0]}`,
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6532` → after: `L6489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6489) · [Before (L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6532)

```diff
-             Ii = void 0 === Gi ? null !== (Ri = lm(li, Wi)) && void 0 !== Ri ? Ri : null : Gi;
+             NZ = void 0 === rZ ? null !== (sZ = gp(yZ, GZ)) && void 0 !== sZ ? sZ : null : rZ;
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6536` → after: `L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6493) · [Before (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6536)

```diff
-             eventValue: CW(void 0 === Gi ? li : mi, Ii, ei)
+             eventValue: Qp(void 0 === rZ ? yZ : pZ, NZ, aZ)
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6539` → after: `L6496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6496) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6539)

```diff
-         var Im = Ui(4800);
+         var Cp = QZ(4844);
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6602` → after: `L6559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6559) · [Before (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6602)

```diff
-               selection: null !== mi && void 0 !== mi ? mi : zm,
+               selection: null !== pZ && void 0 !== pZ ? pZ : np,
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6626` → after: `L6583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6583) · [Before (L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6626)

```diff
-                 const ui = (0, Im.e)();
+                 const fZ = (0, Cp.b)();
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6665` → after: `L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6622) · [Before (L6665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6665)

```diff
-           } = (0, Xi.H)(), {
+           } = (0, uZ.J)(), {
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6668-L6669` → after: `L6625-L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6625-L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6625-L6626) · [Before (L6668-L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6668-L6669)

```diff
-           } = (0, Qi.d)(), [Yi, di] = (0, ei.useState)(!1), Oi = (0, le.g)((() => xi.d.getGameEventValues(Zi, mi)), [mi], !zi, "Failed to load game event values"), Ti = (0, le.g)((() => xi.d.getGamePlayerEventValues(Zi, mi)), [mi], !zi, "Failed to load game player event values"), … [truncated]
-             events: null !== (ui = null === qi || void 0 === qi ? void 0 : qi.eventValues) && void 0 !== ui ? ui : null,
+           } = (0, qZ.d)(), [hZ, oZ] = (0, aZ.useState)(!1), JZ = (0, ya.h)((() => DZ.d.getGameEventValues(vZ, pZ)), [pZ], !zZ, "Failed to load game event values"), bZ = (0, ya.h)((() => DZ.d.getGamePlayerEventValues(vZ, pZ)), [pZ], !zZ, "Failed to load game player event values"), … [truncated]
+             events: null !== (fZ = null === AZ || void 0 === AZ ? void 0 : AZ.eventValues) && void 0 !== fZ ? fZ : null,
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6673` → after: `L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6630) · [Before (L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6673)

```diff
-           }), ji = oR(null !== (Ui = null === qi || void 0 === qi ? void 0 : qi.eventValues) && void 0 !== Ui ? Ui : null, li);
+           }), eZ = Ys(null !== (QZ = null === AZ || void 0 === AZ ? void 0 : AZ.eventValues) && void 0 !== QZ ? QZ : null, yZ);
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6709` → after: `L6666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6666) · [Before (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6709)

```diff
-               children: [null !== qi && null !== ji ? ni : (0, Vi.jsx)("div", {}), ki]
+               children: [null !== AZ && null !== eZ ? MZ : (0, XZ.jsx)("div", {}), LZ]
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6711` → after: `L6668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6668) · [Before (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6711)

```diff
-             Ei = ii => (0, Vi.jsx)(su.e, {
+             EZ = ZZ => (0, XZ.jsx)(hf.d, {
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6717` → after: `L6674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6674) · [Before (L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6717)

```diff
-             fi = (0, Vi.jsx)(su.e, {
+             tZ = (0, XZ.jsx)(hf.d, {
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6721` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6678) · [Before (L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6721)

```diff
-               children: (0, Vi.jsx)(ti.e, {})
+               children: (0, XZ.jsx)(cZ.d, {})
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6725` → after: `L6682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6682) · [Before (L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6725)

```diff
-             return "loading" === Oi.status ? ii = fi : "error" === Oi.status && (ii = Ei(Di("studio:statsUnavailable"))), (0, Vi.jsxs)("div", {
+             return "loading" === JZ.status ? ZZ = tZ : "error" === JZ.status && (ZZ = EZ(KZ("studio:statsUnavailable"))), (0, XZ.jsxs)("div", {
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6730` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6687) · [Before (L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6730)

```diff
-           const Ni = null !== (Ri = null === ri || void 0 === ri ? void 0 : ri.eventValues[ji.gameCategory]) && void 0 !== Ri ? Ri : null,
+           const iZ = null !== (sZ = null === SZ || void 0 === SZ ? void 0 : SZ.eventValues[eZ.gameCategory]) && void 0 !== sZ ? sZ : null,
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6734` → after: `L6691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6691) · [Before (L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6734)

```diff
-             return "loading" === gi.status ? ii = fi : "error" === gi.status && (ii = Ei(Di("studio:statsUnavailable"))), (0, Vi.jsxs)("div", {
+             return "loading" === WZ.status ? ZZ = tZ : "error" === WZ.status && (ZZ = EZ(KZ("studio:statsUnavailable"))), (0, XZ.jsxs)("div", {
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6793` → after: `L6750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6750) · [Before (L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6793)

```diff
-             return `#${[1,3,5].map((ei=>{const Ri=parseInt(ii.slice(ei,ei+2),16),Wi=parseInt(ui.slice(ei,ei+2),16);return Math.round(Ri+(Wi-Ri)*Ui).toString(16).padStart(2,"0")})).join("")}`
+             return `#${[1,3,5].map((aZ=>{const sZ=parseInt(ZZ.slice(aZ,aZ+2),16),GZ=parseInt(fZ.slice(aZ,aZ+2),16);return Math.round(sZ+(GZ-sZ)*QZ).toString(16).padStart(2,"0")})).join("")}`
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6799` → after: `L6756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6756) · [Before (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6799)

```diff
-           return [KR(ii.gameCategory, ui), ...[ii.eventType, ii.eventValue].map((ii => "" === ii ? Ui : ii))].join(" / ")
+           return [Vs(ZZ.gameCategory, fZ), ...[ZZ.eventType, ZZ.eventValue].map((ZZ => "" === ZZ ? QZ : ZZ))].join(" / ")
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6806` → after: `L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6763) · [Before (L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6806)

```diff
-           return (0, ei.useMemo)((() => null !== ui ? ui : null === Ui ? [] : [{
+           return (0, aZ.useMemo)((() => null !== fZ ? fZ : null === QZ ? [] : [{
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6832` → after: `L6789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6789) · [Before (L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6832)

```diff
-         var jm = Ui(9789);
+         var Ep = QZ(10045);
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6837` → after: `L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6794) · [Before (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6837)

```diff
-           return null === ii ? Vm : JSON.stringify([ii.eventType, ii.eventValue])
+           return null === ZZ ? ip : JSON.stringify([ZZ.eventType, ZZ.eventValue])
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6842` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6799) · [Before (L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6842)

```diff
-           if (ii.length <= 1) return null !== (ui = ii[0]) && void 0 !== ui ? ui : null;
+           if (ZZ.length <= 1) return null !== (fZ = ZZ[0]) && void 0 !== fZ ? fZ : null;
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6855` → after: `L6812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6812) · [Before (L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6855)

```diff
-                   const Ui = (null !== (li = ui[Number(ii)]) && void 0 !== li ? li : 0) + ei;
+                   const QZ = (null !== (yZ = fZ[Number(ZZ)]) && void 0 !== yZ ? yZ : 0) + aZ;
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6944` → after: `L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6901) · [Before (L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6944)

```diff
-                 Ii = null !== (Ri = null === (Wi = ui.values[ii]) || void 0 === Wi ? void 0 : Wi[li]) && void 0 !== Ri ? Ri : 0;
+                 NZ = null !== (sZ = null === (GZ = fZ.values[ZZ]) || void 0 === GZ ? void 0 : GZ[yZ]) && void 0 !== sZ ? sZ : 0;
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6971` → after: `L6928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6928) · [Before (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6971)

```diff
-             position: (0, jm.F)(ui, ii)
+             position: (0, Ep.L)(fZ, ZZ)
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6995` → after: `L6952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6952) · [Before (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L6995)

```diff
-               children: (0, Gi.Q)(ui.count)
+               children: (0, rZ.M)(fZ.count)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7008` → after: `L6965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6965) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7008)

```diff
-           } = (0, Xi.H)(), mi = (0, ei.useRef)(null), {
+           } = (0, uZ.J)(), pZ = (0, aZ.useRef)(null), {
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7018` → after: `L6975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L6975) · [Before (L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7018)

```diff
-               Ui = void 0 === mi ? Ri : [...Ri, mi], ei = Wi.filter((ii => ii !== mi))
+               QZ = void 0 === pZ ? sZ : [...sZ, pZ], aZ = GZ.filter((ZZ => ZZ !== pZ))
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7050` → after: `L7007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7007) · [Before (L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7050)

```diff
-               children: (0, Vi.jsxs)(su.e, {
+               children: (0, XZ.jsxs)(hf.d, {
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7088` → after: `L7045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7045) · [Before (L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7088)

```diff
-                     children: `${ii.name} \xb7 ${(0,Gi.Q)(ii.count)}`
+                     children: `${ZZ.name} \xb7 ${(0,rZ.M)(ZZ.count)}`
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7104` → after: `L7061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7061) · [Before (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7104)

```diff
-           } = (0, Xi.H)(), Wi = function(ii, ui, Ui) {
+           } = (0, uZ.J)(), GZ = function(ZZ, fZ, QZ) {
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7148` → after: `L7105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7105) · [Before (L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7148)

```diff
-           } = (0, Xi.H)(), mi = null !== (ui = Ui.find((ii => ii.eventType === (null === ei || void 0 === ei ? void 0 : ei.eventType)))) && void 0 !== ui ? ui : null;
+           } = (0, uZ.J)(), pZ = null !== (fZ = QZ.find((ZZ => ZZ.eventType === (null === aZ || void 0 === aZ ? void 0 : aZ.eventType)))) && void 0 !== fZ ? fZ : null;
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7177-L7178` → after: `L7134-L7135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7134-L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7134-L7135) · [Before (L7177-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7177-L7178)

```diff
-         Ui(9793);
-         var bm = Ui(6035);
+         QZ(10049);
+         var xp = QZ(6141);
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7211` → after: `L7168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7168) · [Before (L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7211)

```diff
-             fullyOpaqueFrom: vi = jm.c,
+             fullyOpaqueFrom: gZ = Ep.e,
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7221` → after: `L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7178) · [Before (L7221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7221)

```diff
-           } = (0, Xi.H)(), di = (0, ei.useRef)(null), ti = (0, ei.useRef)(null), Ti = (0, bm.b)(di), [qi, gi] = (0, ei.useState)(null), [ri, ki] = (0, ei.useState)({
+           } = (0, uZ.J)(), oZ = (0, aZ.useRef)(null), cZ = (0, aZ.useRef)(null), bZ = (0, xp.b)(oZ), [AZ, WZ] = (0, aZ.useState)(null), [SZ, LZ] = (0, aZ.useState)({
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7253-L7254` → after: `L7210-L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7210-L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7210-L7211) · [Before (L7253-L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7253-L7254)

```diff
-               grid: om(Si, Ri, (ii => (0, jm.w)(ii, Ii, vi) > 0)),
-               scale: (0, jm.y)((0, jm.g)(Si))
+               grid: Op(IZ, sZ, (ZZ => (0, Ep.A)(ZZ, NZ, gZ) > 0)),
+               scale: (0, Ep.E)((0, Ep.k)(IZ))
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7256` → after: `L7213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7213) · [Before (L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7256)

```diff
-           }), [Si, Ri, Ii, vi]), ci = vl(Wi, li, Ti, Hi), oi = null !== qi && void 0 !== qi ? qi : ci, Fi = 0 === Ti.width || 0 === Ti.height ? null : function(ii, ui) {
+           }), [IZ, sZ, NZ, gZ]), UZ = Ky(GZ, yZ, bZ, dZ), kZ = null !== AZ && void 0 !== AZ ? AZ : UZ, VZ = 0 === bZ.width || 0 === bZ.height ? null : function(ZZ, fZ) {
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7307-L7308` → after: `L7264-L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7264-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7264-L7265) · [Before (L7307-L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7307-L7308)

```diff
-                   const ui = (0, jm.w)(ii, Ii, vi);
-                   return ui <= 0 ? null : [...(0, jm.o)((0, jm.F)(ii, Ii)), ui]
+                   const fZ = (0, Ep.A)(ZZ, NZ, gZ);
+                   return fZ <= 0 ? null : [...(0, Ep.s)((0, Ep.L)(ZZ, NZ)), fZ]
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7311-L7312` → after: `L7268-L7269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7268-L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7268-L7269) · [Before (L7311-L7312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7311-L7312)

```diff
-                   const ui = (0, jm.m)(ii, Ki.scale);
-                   return ui <= 0 ? null : [...jm.J, ui]
+                   const fZ = (0, Ep.r)(ZZ, PZ.scale);
+                   return fZ <= 0 ? null : [...Ep.O, fZ]
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7393` → after: `L7350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7350) · [Before (L7393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7393)

```diff
-                   const ei = null !== Ui && void 0 !== Ui ? Ui : ci;
+                   const aZ = null !== QZ && void 0 !== QZ ? QZ : UZ;
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7402` → after: `L7359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7359) · [Before (L7402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7402)

```diff
-                 gi((Ui => Sl(null !== Ui && void 0 !== Ui ? Ui : ci, ii, ui, Mi, bi)))
+                 WZ((QZ => vy(null !== QZ && void 0 !== QZ ? QZ : UZ, ZZ, fZ, FZ, TZ)))
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7416` → after: `L7373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7373) · [Before (L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7416)

```diff
-               ii.width = Math.round(Ui.width * Ii), ii.height = Math.round(Ui.height * Ii), ii.style.width = `${Ui.width}px`, ii.style.height = `${Ui.height}px`;
+               ZZ.width = Math.round(QZ.width * NZ), ZZ.height = Math.round(QZ.height * NZ), ZZ.style.width = `${QZ.width}px`, ZZ.style.height = `${QZ.height}px`;
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7419` → after: `L7376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7376) · [Before (L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7419)

```diff
-               vi.setTransform(Ii, 0, 0, Ii, 0, 0), vi.clearRect(0, 0, Ui.width, Ui.height), vi.imageSmoothingEnabled = !1, vi.fillStyle = jm.N, vi.fillRect(0, 0, Ui.width, Ui.height), null !== Ri && vi.drawImage(Ri.canvas, Gl(Wi, mi, Ri.maxX), mi.y + (Ri.minZ - Wi.minZ) * mi.scal … [truncated]
+               gZ.setTransform(NZ, 0, 0, NZ, 0, 0), gZ.clearRect(0, 0, QZ.width, QZ.height), gZ.imageSmoothingEnabled = !1, gZ.fillStyle = Ep.Q, gZ.fillRect(0, 0, QZ.width, QZ.height), null !== sZ && gZ.drawImage(sZ.canvas, Iy(GZ, pZ, sZ.maxX), pZ.y + (sZ.minZ - GZ.minZ) * pZ.scal … [truncated]
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7438` → after: `L7395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7395) · [Before (L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7438)

```diff
-                 const Wi = (0, jm.D)(Ul / Ri.scale),
+                 const GZ = (0, Ep.J)(Gy / sZ.scale),
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7441` → after: `L7398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7398) · [Before (L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7441)

```diff
-                 ii.fillStyle = ui.getPropertyValue("--heatmap-axis-band").trim(), ii.fillRect(0, 0, Ui.width, Rl), ii.fillRect(0, Rl, Wl, Ui.height - Rl), ii.fillStyle = ui.color, ii.strokeStyle = ui.color, ii.font = `11px ${ui.fontFamily}`, ii.textBaseline = "middle", ii.lineWid … [truncated]
+                 ZZ.fillStyle = fZ.getPropertyValue("--heatmap-axis-band").trim(), ZZ.fillRect(0, 0, QZ.width, yy), ZZ.fillRect(0, yy, ry, QZ.height - yy), ZZ.fillStyle = fZ.color, ZZ.strokeStyle = fZ.color, ZZ.font = `11px ${fZ.fontFamily}`, ZZ.textBaseline = "middle", ZZ.lineWid … [truncated]
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7446` → after: `L7403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7403) · [Before (L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7446)

```diff
-                   ii.moveTo(ui, Rl - 4), ii.lineTo(ui, Rl), ii.fillText(`x ${vi}`, ui, Rl / 2 - 1)
+                   ZZ.moveTo(fZ, yy - 4), ZZ.lineTo(fZ, yy), ZZ.fillText(`x ${gZ}`, fZ, yy / 2 - 1)
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7452` → after: `L7409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7409) · [Before (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7452)

```diff
-                   ii.moveTo(Wl - 4, ui), ii.lineTo(Wl, ui), ii.fillText(`z ${vi}`, Wl - 6, ui)
+                   ZZ.moveTo(ry - 4, fZ), ZZ.lineTo(ry, fZ), ZZ.fillText(`z ${gZ}`, ry - 6, fZ)
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7458` → after: `L7415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7415) · [Before (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7458)

```diff
-           const Bi = null === ji ? 0 : null !== (ui = null === (Ui = Ri.values[ji.x]) || void 0 === Ui ? void 0 : Ui[ji.z]) && void 0 !== ui ? ui : 0,
+           const lZ = null === eZ ? 0 : null !== (fZ = null === (QZ = sZ.values[eZ.x]) || void 0 === QZ ? void 0 : QZ[eZ.z]) && void 0 !== fZ ? fZ : 0,
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7478` → after: `L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7435) · [Before (L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7478)

```diff
-                 left: `calc(${Wl}px + 0.5rem)`
+                 left: `calc(${ry}px + 0.5rem)`
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7483` → after: `L7440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7440) · [Before (L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7483)

```diff
-                 count: (0, Gi.Q)(Bi)
+                 count: (0, rZ.M)(lZ)
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7492` → after: `L7449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7449) · [Before (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7492)

```diff
-                   children: (0, Vi.jsx)(Oi.e, {
+                   children: (0, XZ.jsx)(JZ.d, {
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7499` → after: `L7456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7456) · [Before (L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7499)

```diff
-                   children: (0, Vi.jsx)(Oi.e, {
+                   children: (0, XZ.jsx)(JZ.d, {
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7508` → after: `L7465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7465) · [Before (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7508)

```diff
-                 children: (0, Vi.jsx)(Oi.e, {
+                 children: (0, XZ.jsx)(JZ.d, {
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7517-L7519` → after: `L7474-L7476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7474-L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7474-L7476) · [Before (L7517-L7519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7517-L7519)

```diff
-           const Ri = ei ? Wl : 0,
-             Wi = ei ? Rl : 0,
-             mi = Math.max(1, Ui.width - Ri - (ei ? Rl : 0)),
+           const sZ = aZ ? ry : 0,
+             GZ = aZ ? yy : 0,
+             pZ = Math.max(1, QZ.width - sZ - (aZ ? yy : 0)),
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7563` → after: `L7520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7520) · [Before (L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7563)

```diff
-           return `${ui.minX},${ui.maxX},${ui.minZ},${ui.maxZ},${Ui}`
+           return `${fZ.minX},${fZ.maxX},${fZ.minZ},${fZ.maxZ},${QZ}`
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7624` → after: `L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7581) · [Before (L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7624)

```diff
-           const Wi = (0, ei.useMemo)((() => (0, jm.R)(ui.heatmap)), [ui.heatmap]),
+           const GZ = (0, aZ.useMemo)((() => (0, Ep.Y)(fZ.heatmap)), [fZ.heatmap]),
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7626-L7627` → after: `L7583-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7583-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7583-L7584) · [Before (L7626-L7627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7626-L7627)

```diff
-             li = (0, ei.useMemo)((() => (0, jm.e)(Wi)), [Wi]),
-             Gi = (0, ei.useMemo)((() => (0, jm.y)((0, jm.g)(Wi))), [Wi]);
+             yZ = (0, aZ.useMemo)((() => (0, Ep.h)(GZ)), [GZ]),
+             rZ = (0, aZ.useMemo)((() => (0, Ep.E)((0, Ep.k)(GZ))), [GZ]);
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7654` → after: `L7611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7611) · [Before (L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7654)

```diff
-             kN: Wi
+             Zk: GZ
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7658` → after: `L7615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7615) · [Before (L7658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7658)

```diff
-           } = (0, Xi.H)(), li = (0, ei.useRef)(null);
+           } = (0, uZ.J)(), yZ = (0, aZ.useRef)(null);
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7676` → after: `L7633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7633) · [Before (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7676)

```diff
-               children: [(0, Vi.jsx)(Oi.e, {
+               children: [(0, XZ.jsx)(JZ.d, {
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7681` → after: `L7638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7638) · [Before (L7681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7681)

```diff
-                 (0, Qe.e)(li.current)
+                 (0, qa.d)(yZ.current)
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7683` → after: `L7640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7640) · [Before (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7683)

```diff
-               children: [(0, Vi.jsx)(Oi.e, {
+               children: [(0, XZ.jsx)(JZ.d, {
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7694` → after: `L7651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7651) · [Before (L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7694)

```diff
-           return ui > 0 ? `${ui}:${String(Ui).padStart(2,"0")}:${ei}` : `${Ui}:${ei}`
+           return fZ > 0 ? `${fZ}:${String(QZ).padStart(2,"0")}:${aZ}` : `${QZ}:${aZ}`
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7700` → after: `L7657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7657) · [Before (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7700)

```diff
-               count: (0, Gi.Q)(ui)
+               count: (0, rZ.M)(fZ)
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7704` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7661) · [Before (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7704)

```diff
-               count: (0, Gi.Q)(ui)
+               count: (0, rZ.M)(fZ)
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7719` → after: `L7676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7676) · [Before (L7719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7719)

```diff
-               count: (0, Gi.Q)(Ri)
+               count: (0, rZ.M)(sZ)
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7721` → after: `L7678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7678) · [Before (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7721)

```diff
-             const li = null !== (Wi = null === (mi = ui.values[Ui]) || void 0 === mi ? void 0 : mi[ei]) && void 0 !== Wi ? Wi : 0;
+             const yZ = null !== (GZ = null === (pZ = fZ.values[QZ]) || void 0 === pZ ? void 0 : pZ[aZ]) && void 0 !== GZ ? GZ : 0;
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7725-L7726` → after: `L7682-L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7682-L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7682-L7683) · [Before (L7725-L7726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7725-L7726)

```diff
-               count: (0, Gi.Q)(Ri),
-               players: (0, Gi.Q)(li)
+               count: (0, rZ.M)(sZ),
+               players: (0, rZ.M)(yZ)
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7738` → after: `L7695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7695) · [Before (L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7738)

```diff
-               count: (0, Gi.Q)(Wi)
+               count: (0, rZ.M)(GZ)
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7740` → after: `L7697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7697) · [Before (L7740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7740)

```diff
-             const vi = null !== (mi = null === (li = ui.frequencies[Ui]) || void 0 === li || null === (Ii = li[ei]) || void 0 === Ii ? void 0 : Ii[Ri]) && void 0 !== mi ? mi : 0;
+             const gZ = null !== (pZ = null === (yZ = fZ.frequencies[QZ]) || void 0 === yZ || null === (NZ = yZ[aZ]) || void 0 === NZ ? void 0 : NZ[sZ]) && void 0 !== pZ ? pZ : 0;
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7745-L7746` → after: `L7702-L7703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7702-L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7702-L7703) · [Before (L7745-L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7745-L7746)

```diff
-               count: (0, Gi.Q)(Wi),
-               players: (0, Gi.Q)(vi)
+               count: (0, rZ.M)(GZ),
+               players: (0, rZ.M)(gZ)
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7758-L7759` → after: `L7715-L7716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7715-L7716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7715-L7716) · [Before (L7758-L7759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7758-L7759)

```diff
-               count: (0, Gi.Q)(null !== (mi = null === (li = ui.values[ei]) || void 0 === li ? void 0 : li[Ri]) && void 0 !== mi ? mi : 0),
-               players: (0, Gi.Q)(null !== (Ii = null === (vi = Ui.values[ei]) || void 0 === vi ? void 0 : vi[Ri]) && void 0 !== Ii ? Ii : 0)
+               count: (0, rZ.M)(null !== (pZ = null === (yZ = fZ.values[aZ]) || void 0 === yZ ? void 0 : yZ[sZ]) && void 0 !== pZ ? pZ : 0),
+               players: (0, rZ.M)(null !== (NZ = null === (gZ = QZ.values[aZ]) || void 0 === gZ ? void 0 : gZ[sZ]) && void 0 !== NZ ? NZ : 0)
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7772-L7773` → after: `L7729-L7730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7729-L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7729-L7730) · [Before (L7772-L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7772-L7773)

```diff
-               count: (0, Gi.Q)(null !== (li = null === (Ii = ui.frequencies[ei]) || void 0 === Ii || null === (vi = Ii[Ri]) || void 0 === vi ? void 0 : vi[Wi]) && void 0 !== li ? li : 0),
-               players: (0, Gi.Q)(null !== (Si = null === (Pi = Ui.frequencies[ei]) || void 0 === Pi || null === (Di = Pi[Ri]) || void 0 === Di ? void 0 : Di[Wi]) && void 0 !== Si ? Si : 0)
+               count: (0, rZ.M)(null !== (yZ = null === (NZ = fZ.frequencies[aZ]) || void 0 === NZ || null === (gZ = NZ[sZ]) || void 0 === gZ ? void 0 : gZ[GZ]) && void 0 !== yZ ? yZ : 0),
+               players: (0, rZ.M)(null !== (IZ = null === (CZ = QZ.frequencies[aZ]) || void 0 === CZ || null === (KZ = CZ[sZ]) || void 0 === KZ ? void 0 : KZ[GZ]) && void 0 !== IZ ? IZ : 0)
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7779` → after: `L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7736) · [Before (L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7779)

```diff
-           return null !== ui && void 0 !== ui ? ui : ii("Positions per Block")
+           return null !== fZ && void 0 !== fZ ? fZ : ZZ("Positions per Block")
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7803` → after: `L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7760) · [Before (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7803)

```diff
-                 background: (0, jm.s)()
+                 background: (0, Ep.y)()
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7812` → after: `L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7769) · [Before (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7812)

```diff
-                     transform: `translateX(-${ui})`
+                     transform: `translateX(-${fZ})`
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7814` → after: `L7771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7771) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7814)

```diff
-                   children: "perPosition" === ei ? tl(ii.count) : (0, Gi.Q)(ii.count)
+                   children: "perPosition" === aZ ? Wy(ZZ.count) : (0, rZ.M)(ZZ.count)
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7824` → after: `L7781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7781) · [Before (L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7824)

```diff
-           } = (0, Xi.H)();
+           } = (0, uZ.J)();
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7833` → after: `L7790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7790) · [Before (L7833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7833)

```diff
-                 background: (0, jm.k)()
+                 background: (0, Ep.o)()
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7842` → after: `L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7799) · [Before (L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7842)

```diff
-           } = (0, Xi.H)();
+           } = (0, uZ.J)();
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7859` → after: `L7816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7816) · [Before (L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7859)

```diff
-           const ei = null !== ii && void 0 !== ii ? ii : ui > 0 ? -1 : Ui + 1;
+           const aZ = null !== ZZ && void 0 !== ZZ ? ZZ : fZ > 0 ? -1 : QZ + 1;
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7873` → after: `L7830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7830) · [Before (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7873)

```diff
-           } = (0, Xi.H)(), vi = (0, ei.useRef)(null), Si = (0, bm.b)(vi), Pi = (0, ei.useRef)(!1), {
+           } = (0, uZ.J)(), gZ = (0, aZ.useRef)(null), IZ = (0, xp.b)(gZ), CZ = (0, aZ.useRef)(!1), {
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7880` → after: `L7837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7837) · [Before (L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7880)

```diff
-               ui.push(null !== (Ui = null === (ei = ii.heatmapsByInterval[Ri]) || void 0 === ei ? void 0 : ei.totalCount) && void 0 !== Ui ? Ui : 0)
+               fZ.push(null !== (QZ = null === (aZ = ZZ.heatmapsByInterval[sZ]) || void 0 === aZ ? void 0 : aZ.totalCount) && void 0 !== QZ ? QZ : 0)
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7883` → after: `L7840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7840) · [Before (L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7883)

```diff
-           }(Ri)), [Ri]), di = null === li ? 0 : null !== (ui = Yi[li]) && void 0 !== ui ? ui : 0, si = ii => {
+           }(sZ)), [sZ]), oZ = null === yZ ? 0 : null !== (fZ = hZ[yZ]) && void 0 !== fZ ? fZ : 0, nZ = ZZ => {
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7887` → after: `L7844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7844) · [Before (L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7887)

```diff
-           }, Oi = Si.width / zi, ti = null !== (Ui = El.find((ii => ii * Oi >= Hl))) && void 0 !== Ui ? Ui : 3600 * Math.ceil(Hl / Oi / 3600), Ti = [];
+           }, JZ = IZ.width / zZ, cZ = null !== (QZ = Py.find((ZZ => ZZ * JZ >= Hy))) && void 0 !== QZ ? QZ : 3600 * Math.ceil(Hy / JZ / 3600), bZ = [];
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7957-L7958` → after: `L7914-L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7914-L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7914-L7915) · [Before (L7957-L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7957-L7958)

```diff
-         var yl = Ui(7205),
-           Kl = Ui(9799);
+         var Vy = QZ(7364),
+           Dy = QZ(10055);
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7960` → after: `L7917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7917) · [Before (L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7960)

```diff
-         const ol = (0, ei.lazy)((() => Promise.all([Ui.e(335), Ui.e(327)]).then((() => Ui(43244)))));
+         const Oy = (0, aZ.lazy)((() => Promise.all([QZ.e(335), QZ.e(327)]).then((() => QZ(43806)))));
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L7988` → after: `L7945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7945) · [Before (L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L7988)

```diff
-           } = (0, Xi.H)(), {
+           } = (0, uZ.J)(), {
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8018` → after: `L7975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7975) · [Before (L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8018)

```diff
-                 ii.defaultPrevented || ii.repeat || ii.ctrlKey || ii.metaKey || ii.altKey || "Tab" !== ii.code && (0, Kl.d)("replayPlayPause", ii.code) && !(0, yl.h)(ii.target) && (ii.preventDefault(), Di.current())
+                 ZZ.defaultPrevented || ZZ.repeat || ZZ.ctrlKey || ZZ.metaKey || ZZ.altKey || "Tab" !== ZZ.code && (0, Dy.b)("replayPlayPause", ZZ.code) && !(0, Vy.k)(ZZ.target) && (ZZ.preventDefault(), KZ.current())
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8029` → after: `L7986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7986) · [Before (L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8029)

```diff
-             lastInterval: null !== (ui = null === Ei || void 0 === Ei ? void 0 : Ei.lastInterval) && void 0 !== ui ? ui : null,
+             lastInterval: null !== (fZ = null === EZ || void 0 === EZ ? void 0 : EZ.lastInterval) && void 0 !== fZ ? fZ : null,
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8034` → after: `L7991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7991) · [Before (L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8034)

```diff
-           }, Ki = null !== Hi && void 0 !== Hi ? Hi : ni, ci = (0, ei.useMemo)((() => (0, jm.R)(ni)), [ni]), oi = (0, ei.useMemo)((() => null === Hi ? ci : (0, jm.R)(Hi)), [Hi, ci]), Fi = (0, ei.useMemo)((() => {
+           }, PZ = null !== dZ && void 0 !== dZ ? dZ : MZ, UZ = (0, aZ.useMemo)((() => (0, Ep.Y)(MZ)), [MZ]), kZ = (0, aZ.useMemo)((() => null === dZ ? UZ : (0, Ep.Y)(dZ)), [dZ, UZ]), VZ = (0, aZ.useMemo)((() => {
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8036` → after: `L7993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7993) · [Before (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8036)

```diff
-             return null === Ii ? ii : Nm(ii, Ii.area)
+             return null === NZ ? ZZ : kp(ZZ, NZ.area)
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8039-L8040` → after: `L7996-L7997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR7996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L7996-L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L7996-L7997) · [Before (L8039-L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8039-L8040)

```diff
-             const Ui = Math.min(Ki.min[1], null !== (ii = null === Ii || void 0 === Ii ? void 0 : Ii.iu) && void 0 !== ii ? ii : 1 / 0),
-               ei = Math.max(Ki.max[1], null !== (ui = null === Ii || void 0 === Ii ? void 0 : Ii.uu) && void 0 !== ui ? ui : -1 / 0);
+             const QZ = Math.min(PZ.min[1], null !== (ZZ = null === NZ || void 0 === NZ ? void 0 : NZ.Va) && void 0 !== ZZ ? ZZ : 1 / 0),
+               aZ = Math.max(PZ.max[1], null !== (fZ = null === NZ || void 0 === NZ ? void 0 : NZ.Da) && void 0 !== fZ ? fZ : -1 / 0);
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8047` → after: `L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8004) · [Before (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8047)

```diff
-             return ym(null === vi || null === Ei ? ci : null !== (ii = Ei.allHeightsGrids[vi]) && void 0 !== ii ? ii : {
+             return Vp(null === gZ || null === EZ ? UZ : null !== (ZZ = EZ.allHeightsGrids[gZ]) && void 0 !== ZZ ? ZZ : {
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8054` → after: `L8011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8011) · [Before (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8054)

```diff
-             return Km(null !== (ii = Ei.heatmapsByInterval[vi]) && void 0 !== ii ? ii : {
+             return Dp(null !== (ZZ = EZ.heatmapsByInterval[gZ]) && void 0 !== ZZ ? ZZ : {
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8063` → after: `L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8020) · [Before (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8063)

```diff
-             return null === vi ? oi : null !== (ii = null === Ii || void 0 === Ii ? void 0 : Ii.allHeightsGrids[vi]) && void 0 !== ii ? ii : {
+             return null === gZ ? kZ : null !== (ZZ = null === NZ || void 0 === NZ ? void 0 : NZ.allHeightsGrids[gZ]) && void 0 !== ZZ ? ZZ : {
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8069` → after: `L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8026) · [Before (L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8069)

```diff
-             return null === vi ? Ki : null !== (ii = null === Ii || void 0 === Ii ? void 0 : Ii.heatmapsByInterval[vi]) && void 0 !== ii ? ii : {
+             return null === gZ ? PZ : null !== (ZZ = null === NZ || void 0 === NZ ? void 0 : NZ.heatmapsByInterval[gZ]) && void 0 !== ZZ ? ZZ : {
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8084` → after: `L8041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8041) · [Before (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8084)

```diff
-                 li[mi] = cm(Wi, null !== (ei = null === (Ri = ui.values[ii]) || void 0 === Ri ? void 0 : Ri[mi]) && void 0 !== ei ? ei : 0)
+                 yZ[pZ] = Yp(GZ, null !== (aZ = null === (sZ = fZ.values[ZZ]) || void 0 === sZ ? void 0 : sZ[pZ]) && void 0 !== aZ ? aZ : 0)
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8104` → after: `L8061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8061) · [Before (L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8104)

```diff
-                     Si = cm(Ii, null !== (Ri = null === (Wi = ui.frequencies[ii]) || void 0 === Wi || null === (mi = Wi[Gi]) || void 0 === mi ? void 0 : mi[li]) && void 0 !== Ri ? Ri : 0);
+                     IZ = Yp(NZ, null !== (sZ = null === (GZ = fZ.frequencies[ZZ]) || void 0 === GZ || null === (pZ = GZ[rZ]) || void 0 === pZ ? void 0 : pZ[yZ]) && void 0 !== sZ ? sZ : 0);
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8114` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8071) · [Before (L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8114)

```diff
-           }(Mi, wi) : Mi), [bi, Mi, wi]), Ci = (0, ei.useMemo)((() => (0, jm.y)(Pi ? (0, jm.C)(Li) : (0, jm.g)(Bi))), [Pi, Li, Bi]), iu = (0, Xe.z)(), uu = (0, ei.useMemo)((() => (0, jm.e)(oi)), [oi]), Uu = (0, ei.useMemo)((() => (0, jm.q)(Ki)), [Ki]), eu = Pi ? Mi.totalCount : ( … [truncated]
+           }(FZ, mZ) : FZ), [TZ, FZ, mZ]), wZ = (0, aZ.useMemo)((() => (0, Ep.E)(CZ ? (0, Ep.F)(xZ) : (0, Ep.k)(lZ))), [CZ, xZ, lZ]), jZ = (0, ua.A)(), BZ = (0, aZ.useMemo)((() => (0, Ep.h)(kZ)), [kZ]), Zf = (0, aZ.useMemo)((() => (0, Ep.v)(PZ)), [PZ]), ff = CZ ? FZ.totalCount : ( … [truncated]
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8118-L8119` → after: `L8075-L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8075-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8075-L8076) · [Before (L8118-L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8118-L8119)

```diff
-             kN: qi
-           }), Wu = ji("Drag to move, Ctrl + scroll to zoom. Drag along the bottom to pick a time into the game."), mu = Pi ? ji("Click the view to look around with the mouse and fly with your game movement keys, as in first person. Esc or G lets go of the mouse, F4 shows or hides … [truncated]
+             Zk: AZ
+           }), af = eZ("Drag to move, Ctrl + scroll to zoom. Drag along the bottom to pick a time into the game."), sf = CZ ? eZ("Click the view to look around with the mouse and fly with your game movement keys, as in first person. Esc or G lets go of the mouse, F4 shows or hides … [truncated]
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8133` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8090) · [Before (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8133)

```diff
-                   hoverInfo: null === Wi ? mu : `${ji("Counts only include events recorded with a position.")} ${mu}`,
+                   hoverInfo: null === GZ ? sf : `${eZ("Counts only include events recorded with a position.")} ${sf}`,
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8162` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8119) · [Before (L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8162)

```diff
-                 background: null !== (Ui = null === di || void 0 === di ? void 0 : di.topDown) && void 0 !== Ui ? Ui : null,
+                 background: null !== (QZ = null === oZ || void 0 === oZ ? void 0 : oZ.topDown) && void 0 !== QZ ? QZ : null,
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8164` → after: `L8121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8121) · [Before (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8164)

```diff
-                 getReadout: null === Wi ? null : bi ? hl(ji, Ai, Ji) : Tl(ji, null === vi ? oi : null),
+                 getReadout: null === GZ ? null : TZ ? ey(eZ, OZ, RZ) : Sy(eZ, null === gZ ? kZ : null),
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8184` → after: `L8141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8141) · [Before (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8184)

```diff
-                   getReadout: null === Wi ? null : bi ? gl(ji, Mi, wi) : ql(ji, null === vi ? Hi : null)
+                   getReadout: null === GZ ? null : TZ ? My(eZ, FZ, mZ) : Ly(eZ, null === gZ ? dZ : null)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8197` → after: `L8154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8154) · [Before (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8197)

```diff
-                   left: `calc(${Wl}px + 0.5rem)`
+                   left: `calc(${ry}px + 0.5rem)`
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8210-L8211` → after: `L8167-L8168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8167-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8167-L8168) · [Before (L8210-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8210-L8211)

```diff
-                     max: jm.Q,
-                     step: jm.Q / 20,
+                     max: Ep.V,
+                     step: Ep.V / 20,
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8219` → after: `L8176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8176) · [Before (L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8219)

```diff
-                   children: [(0, Vi.jsx)(Ze.d, {
+                   children: [(0, XZ.jsx)(va.c, {
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8240` → after: `L8197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8197) · [Before (L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8240)

```diff
-                   children: (0, Vi.jsx)(Oi.e, {
+                   children: (0, XZ.jsx)(JZ.d, {
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8250` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8207) · [Before (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8250)

```diff
-                   children: [null === vi ? ji("Whole game") : (lu = vi, Gu = Ei.intervalSeconds, `${sl(lu*Gu)}\u2013${sl((lu+1)*Gu)}`), null !== vi && (0, Vi.jsx)("span", {
+                   children: [null === gZ ? eZ("Whole game") : (Gf = gZ, pf = EZ.intervalSeconds, `${by(Gf*pf)}\u2013${by((Gf+1)*pf)}`), null !== gZ && (0, XZ.jsx)("span", {
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8275-L8278` → after: `L8232-L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8232-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8232-L8235) · [Before (L8275-L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8275-L8278)

```diff
-           let Ii = null !== (ei = null === ii || void 0 === ii ? void 0 : ii.lastInterval) && void 0 !== ei ? ei : -1,
-             vi = null !== (Ri = null === ii || void 0 === ii ? void 0 : ii.area) && void 0 !== Ri ? Ri : null,
-             Si = null !== (Wi = null === ii || void 0 === ii ? void 0 : ii.iu) && void 0 !== Wi ? Wi : 1 / 0,
-             Pi = null !== (mi = null === ii || void 0 === ii ? void 0 : ii.uu) && void 0 !== mi ? mi : -1 / 0;
+           let NZ = null !== (aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.lastInterval) && void 0 !== aZ ? aZ : -1,
+             gZ = null !== (sZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.area) && void 0 !== sZ ? sZ : null,
+             IZ = null !== (GZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.Va) && void 0 !== GZ ? GZ : 1 / 0,
+             CZ = null !== (pZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.Da) && void 0 !== pZ ? pZ : -1 / 0;
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8282` → after: `L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8239) · [Before (L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8282)

```diff
-               ui = (0, jm.R)(Zi);
+               fZ = (0, Ep.Y)(vZ);
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8285` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8242) · [Before (L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8285)

```diff
-             vi = null === vi ? Ui : Nm(vi, Ui), Si = Math.min(Si, Zi.min[1]), Pi = Math.max(Pi, Zi.max[1])
+             gZ = null === gZ ? QZ : kp(gZ, QZ), IZ = Math.min(IZ, vZ.min[1]), CZ = Math.max(CZ, vZ.max[1])
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8293-L8294` → after: `L8250-L8251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8250-L8251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8250-L8251) · [Before (L8293-L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8293-L8294)

```diff
-             iu: Si,
-             uu: Pi
+             Va: IZ,
+             Da: CZ
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8311` → after: `L8268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8268) · [Before (L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8311)

```diff
-             lastInterval: null === ei ? Wi : Math.min(Wi, ei - 1),
+             lastInterval: null === aZ ? GZ : Math.min(GZ, aZ - 1),
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8313-L8314` → after: `L8270-L8271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8270-L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8270-L8271) · [Before (L8313-L8314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8313-L8314)

```diff
-             iu: Math.min(Ri.iu, Ui.iu),
-             uu: Math.max(Ri.uu, Ui.uu)
+             Va: Math.min(sZ.Va, QZ.Va),
+             Da: Math.max(sZ.Da, QZ.Da)
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8334` → after: `L8291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8291) · [Before (L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8334)

```diff
-           } = (0, Xi.H)(), {
+           } = (0, uZ.J)(), {
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8337` → after: `L8294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8294) · [Before (L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8337)

```diff
-           } = (0, Qi.d)(), [Si, Pi] = (0, ei.useState)(null), [Di, Zi] = (0, ei.useState)(null), zi = (0, le.g)((() => xi.d.getGamePlayerHeatmap(Ii, Ri.gameAnalyticsId).then((ii => ii.heatmapsByCategory))), [Ii, Ri.gameAnalyticsId], !vi, "Failed to load player heatmaps"), Yi = (0 … [truncated]
+           } = (0, qZ.d)(), [IZ, CZ] = (0, aZ.useState)(null), [KZ, vZ] = (0, aZ.useState)(null), zZ = (0, ya.h)((() => DZ.d.getGamePlayerHeatmap(NZ, sZ.gameAnalyticsId).then((ZZ => ZZ.heatmapsByCategory))), [NZ, sZ.gameAnalyticsId], !gZ, "Failed to load player heatmaps"), hZ = (0 … [truncated]
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8436` → after: `L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8393) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8436)

```diff
-           }(Ri.gameAnalyticsId, Si), Ti = (0, le.e)(zi), qi = (0, ei.useMemo)((() => "loaded" === zi.status ? function(ii) {
+           }(sZ.gameAnalyticsId, IZ), bZ = (0, ya.d)(zZ), AZ = (0, aZ.useMemo)((() => "loaded" === zZ.status ? function(ZZ) {
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8450` → after: `L8407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8407) · [Before (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8450)

```diff
-                 const ii = null !== (ei = Ui.get(Ri.eventType)) && void 0 !== ei ? ei : [];
+                 const ZZ = null !== (aZ = QZ.get(sZ.eventType)) && void 0 !== aZ ? aZ : [];
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8460` → after: `L8417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8417) · [Before (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8460)

```diff
-                     name: "" === ii ? Ui : `${Ui}: ${ii}`,
+                     name: "" === ZZ ? QZ : `${QZ}: ${ZZ}`,
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8467` → after: `L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8424) · [Before (L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8467)

```diff
-                   label: "" === ii.eventValue ? ui : ii.eventValue,
+                   label: "" === ZZ.eventValue ? fZ : ZZ.eventValue,
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8477` → after: `L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8434) · [Before (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8477)

```diff
-             }(null !== (ii = null === di || void 0 === di ? void 0 : di.events) && void 0 !== ii ? ii : [], Gi("general:default"))
+             }(null !== (ZZ = null === oZ || void 0 === oZ ? void 0 : oZ.events) && void 0 !== ZZ ? ZZ : [], rZ("general:default"))
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8496` → after: `L8453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8453) · [Before (L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8496)

```diff
-             if (void 0 === Ui || null === ui.eventValue) return null !== (ei = null === Ui || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ei ? ei : null;
+             if (void 0 === QZ || null === fZ.eventValue) return null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.name) && void 0 !== aZ ? aZ : null;
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8498` → after: `L8455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8455) · [Before (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8498)

```diff
-             return void 0 === Ri ? null : `${Ui.eventType}: ${Ri.label}`
+             return void 0 === sZ ? null : `${QZ.eventType}: ${sZ.label}`
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8507` → after: `L8464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8464) · [Before (L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8507)

```diff
-           }), [ki, ri, di, si, ti]), ni = ji !== si && "error" === si.status, [Hi, Ei] = (0, ei.useState)(null), [fi, Ni] = (0, ei.useState)(!1), [yi, Ki] = (0, ei.useState)(!1), [ci, oi] = (0, ei.useState)(jm.c), [Fi, ai] = (0, ei.useState)({
+           }), [LZ, SZ, oZ, nZ, cZ]), MZ = eZ !== nZ && "error" === nZ.status, [dZ, EZ] = (0, aZ.useState)(null), [tZ, iZ] = (0, aZ.useState)(!1), [HZ, PZ] = (0, aZ.useState)(!1), [UZ, kZ] = (0, aZ.useState)(Ep.e), [VZ, YZ] = (0, aZ.useState)({
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8544` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8501) · [Before (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8544)

```diff
-               ei = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.event) && void 0 !== ui ? ui : null;
+               aZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.event) && void 0 !== fZ ? fZ : null;
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8548-L8549` → after: `L8505-L8506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8505-L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8505-L8506) · [Before (L8548-L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8548-L8549)

```diff
-             uu = null !== (ui = qi.find((ii => ii.gameCategoryId === Si))) && void 0 !== ui ? ui : null,
-             Uu = (0, ei.useMemo)((() => null === uu || null === ki || null === ri ? uu : {
+             BZ = null !== (fZ = AZ.find((ZZ => ZZ.gameCategoryId === IZ))) && void 0 !== fZ ? fZ : null,
+             Zf = (0, aZ.useMemo)((() => null === BZ || null === LZ || null === SZ ? BZ : {
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8596` → after: `L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8553) · [Before (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8596)

```diff
-                 }), Promise.all([Ui.e(101), Ui.e(177)]).then((() => Ui(43224))).then((ui => {
+                 }), Promise.all([QZ.e(101), QZ.e(176)]).then((() => QZ(43787))).then((fZ => {
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8622` → after: `L8579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8579) · [Before (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8622)

```diff
-         var Jl = Ui(45);
+         var wy = QZ(34);
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8625` → after: `L8582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8582) · [Before (L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8625)

```diff
-           return `studioEventFlow:${ii}`
+           return `studioEventFlow:${ZZ}`
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8630` → after: `L8587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8587) · [Before (L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8630)

```diff
-           const Ui = Jl.i.getItem(wl(ii));
+           const QZ = wy.j.getItem(jy(ZZ));
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8632` → after: `L8589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8589) · [Before (L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8632)

```diff
-           return null !== (ui = tR(JSON.stringify(Ui), (ii => ii)).shape) && void 0 !== ui ? ui : XR
+           return null !== (fZ = bs(JSON.stringify(QZ), (ZZ => ZZ)).shape) && void 0 !== fZ ? fZ : us
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8646` → after: `L8603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8603) · [Before (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8646)

```diff
-               0 !== ui.nodes.length ? Jl.i.setItem(wl(ii), ui) : Jl.i.removeItem(wl(ii))
+               0 !== fZ.nodes.length ? wy.j.setItem(jy(ZZ), fZ) : wy.j.removeItem(jy(ZZ))
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8652` → after: `L8609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8609) · [Before (L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8652)

```diff
-               return Ui === ui.shape ? ui : {
+               return QZ === fZ.shape ? fZ : {
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8678` → after: `L8635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8635) · [Before (L8678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8678)

```diff
-           } = (0, Xi.H)(), Pi = (0, ei.useCallback)((ii => KR(ii, Si)), [Si]), {
+           } = (0, uZ.J)(), CZ = (0, aZ.useCallback)((ZZ => Vs(ZZ, IZ)), [IZ]), {
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8681` → after: `L8638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8638) · [Before (L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8681)

```diff
-           } = (0, Qi.d)(), zi = !Zi, [Yi, di] = (0, ei.useState)(Ll), [Oi, ti] = (0, ei.useState)(cR), [Ti, qi] = (0, ei.useState)(cR), [gi, ri] = (0, ei.useState)(null), [ki, ji] = (0, ei.useState)(null), [ni, Hi] = pl(mi.gameAnalyticsId), [Ei, fi] = (0, ei.useState)(cR), [Ni, K … [truncated]
+           } = (0, qZ.d)(), zZ = !vZ, [hZ, oZ] = (0, aZ.useState)(fr), [JZ, cZ] = (0, aZ.useState)(Ds), [bZ, AZ] = (0, aZ.useState)(Ds), [WZ, SZ] = (0, aZ.useState)(null), [LZ, eZ] = (0, aZ.useState)(null), [MZ, dZ] = Zr(pZ.gameAnalyticsId), [EZ, tZ] = (0, aZ.useState)(Ds), [iZ, P … [truncated]
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8684` → after: `L8641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8641) · [Before (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8684)

```diff
-           })))), [mi.gameAnalyticsId, Yi], zi, "Failed to load absolute game event timings"), eu = (0, le.g)((() => xi.d.getGameEventTimingsRelative(Di, mi.gameAnalyticsId).then((ii => ii.eventTimings))), [mi.gameAnalyticsId], zi, "Failed to load relative game event timings"), Ru … [truncated]
+           })))), [pZ.gameAnalyticsId, hZ], zZ, "Failed to load absolute game event timings"), ff = (0, ya.h)((() => DZ.d.getGameEventTimingsRelative(KZ, pZ.gameAnalyticsId).then((ZZ => ZZ.eventTimings))), [pZ.gameAnalyticsId], zZ, "Failed to load relative game event timings"), Qf … [truncated]
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8756` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8713) · [Before (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8756)

```diff
-             Iu = null !== bi && bi.answerId === vi ? bi : null,
+             yf = null !== TZ && TZ.answerId === gZ ? TZ : null,
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8758` → after: `L8715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8715) · [Before (L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8758)

```diff
-             Su = hm(null !== (ui = null === vu || void 0 === vu ? void 0 : vu.absolute) && void 0 !== ui ? ui : null, gi),
+             Nf = ep(null !== (fZ = null === rf || void 0 === rf ? void 0 : rf.absolute) && void 0 !== fZ ? fZ : null, WZ),
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8760` → after: `L8717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8717) · [Before (L8760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8760)

```diff
-               events: null !== (Ui = null === vu || void 0 === vu ? void 0 : vu.absolute) && void 0 !== Ui ? Ui : null,
+               events: null !== (QZ = null === rf || void 0 === rf ? void 0 : rf.absolute) && void 0 !== QZ ? QZ : null,
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8766` → after: `L8723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8723) · [Before (L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8766)

```diff
-               TE: ii => {
+               qP: ZZ => {
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8781` → after: `L8738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8738) · [Before (L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8781)

```diff
-               const Ri = null !== (ui = null === (Ui = vu.absolute[ii.gameCategory]) || void 0 === Ui || null === (ei = Ui[ii.eventType]) || void 0 === ei ? void 0 : ei[ii.eventValue]) && void 0 !== ui ? ui : [],
+               const sZ = null !== (fZ = null === (QZ = rf.absolute[ZZ.gameCategory]) || void 0 === QZ || null === (aZ = QZ[ZZ.eventType]) || void 0 === aZ ? void 0 : aZ[ZZ.eventValue]) && void 0 !== fZ ? fZ : [],
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8797` → after: `L8754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8754) · [Before (L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8797)

```diff
-                   return null !== (ui = Wi.get(Ui)) && void 0 !== ui ? ui : 0
+                   return null !== (fZ = GZ.get(QZ)) && void 0 !== fZ ? fZ : 0
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8799` → after: `L8756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8756) · [Before (L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8799)

```diff
-                 kN: () => {
+                 Zk: () => {
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8813` → after: `L8770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8770) · [Before (L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8813)

```diff
-               TE: ii => {
+               qP: ZZ => {
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8819` → after: `L8776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8776) · [Before (L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8819)

```diff
-               const Ri = null !== (ui = null === Xu || void 0 === Xu || null === (Ui = Xu[ii.gameCategory]) || void 0 === Ui || null === (ei = Ui[ii.eventType]) || void 0 === ei ? void 0 : ei[ii.eventValue]) && void 0 !== ui ? ui : null;
+               const sZ = null !== (fZ = null === Kf || void 0 === Kf || null === (QZ = Kf[ZZ.gameCategory]) || void 0 === QZ || null === (aZ = QZ[ZZ.eventType]) || void 0 === aZ ? void 0 : aZ[ZZ.eventValue]) && void 0 !== fZ ? fZ : null;
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8823-L8824` → after: `L8780-L8781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8780-L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8780-L8781) · [Before (L8823-L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8823-L8824)

```diff
-                 curve: null === Ri ? null : (0, lu.R)(Ri.eventCounts, Ri.maxBucketMinute),
-                 kN: () => {
+                 curve: null === sZ ? null : (0, Gf.U)(sZ.eventCounts, sZ.maxBucketMinute),
+                 Zk: () => {
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8852` → after: `L8809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8809) · [Before (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8852)

```diff
-                       formatValue: Gi.Q,
+                       formatValue: rZ.M,
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8856` → after: `L8813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8813) · [Before (L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8856)

```diff
-                       openedId: null !== (Ri = null === Ai || void 0 === Ai ? void 0 : Ai.id) && void 0 !== Ri ? Ri : 0
+                       openedId: null !== (sZ = null === OZ || void 0 === OZ ? void 0 : OZ.id) && void 0 !== sZ ? sZ : 0
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8868` → after: `L8825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8825) · [Before (L8868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8868)

```diff
-                       formatValue: Gi.Q,
+                       formatValue: rZ.M,
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8872` → after: `L8829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8829) · [Before (L8872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8872)

```diff
-                       openedId: null !== (Wi = null === Ai || void 0 === Ai ? void 0 : Ai.id) && void 0 !== Wi ? Wi : 0
+                       openedId: null !== (GZ = null === OZ || void 0 === OZ ? void 0 : OZ.id) && void 0 !== GZ ? GZ : 0
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8883` → after: `L8840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8840) · [Before (L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8883)

```diff
-                       status: (0, le.e)(Uu),
+                       status: (0, ya.d)(Zf),
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8887` → after: `L8844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8844) · [Before (L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8887)

```diff
-                       formatValue: Gi.Q,
+                       formatValue: rZ.M,
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8900` → after: `L8857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8857) · [Before (L8900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8900)

```diff
-                       status: (0, le.e)(eu),
+                       status: (0, ya.d)(ff),
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8950` → after: `L8907-L8908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8907-L8908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8907-L8908) · [Before (L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L8950)

```diff
-         var uG = Ui(1495);
+         var sr = QZ(1532),
+           Gr = QZ(5822);
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9000` → after: `L8958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8958) · [Before (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9000)

```diff
-               return -1 === ui ? ii : {
+               return -1 === fZ ? ZZ : {
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9014` → after: `L8972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8972) · [Before (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9014)

```diff
-             text: IG(null !== (ei = Ui[2]) && void 0 !== ei ? ei : ""),
+             text: Kr(null !== (aZ = QZ[2]) && void 0 !== aZ ? aZ : ""),
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9029` → after: `L8987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L8987) · [Before (L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9029)

```diff
-           return ui === ii.length || ui > 0 && !/\s/.test(ii[ui - 1]) ? ii : ii.slice(0, ui).trimEnd()
+           return fZ === ZZ.length || fZ > 0 && !/\s/.test(ZZ[fZ - 1]) ? ZZ : ZZ.slice(0, fZ).trimEnd()
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9047` → after: `L9005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR9005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L9005) · [Before (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9047)

```diff
-           return null !== (ui = null === (Ui = UG.find((ii => ii.matches.test(ei)))) || void 0 === Ui ? void 0 : Ui.key) && void 0 !== ui ? ui : null
+           return null !== (fZ = null === (QZ = pr.find((ZZ => ZZ.matches.test(aZ)))) || void 0 === QZ ? void 0 : QZ.key) && void 0 !== fZ ? fZ : null
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9056` → after: `L9014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR9014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L9014) · [Before (L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9056)

```diff
-             const Ri = null !== (ei = ii[Ui - 1]) && void 0 !== ei ? ei : "",
+             const sZ = null !== (aZ = ZZ[QZ - 1]) && void 0 !== aZ ? aZ : "",
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9061-L9062` → after: `L9019-L9020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L9019-L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L9019-L9020) · [Before (L9061-L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9061-L9062)

```diff
-         var YG = Ui(9807),
-           dG = Ui(9833);
+         var cr = QZ(10066),
+           br = QZ(10098);
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9084` → after: `L9042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L9042) · [Before (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9084)

```diff
-           return null === ii || void 0 === ii ? qG : kG(ii / TG, 1)
+           return null === ZZ || void 0 === ZZ ? er : Er(ZZ / Lr, 1)
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9089` → after: `L9047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR9047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L9047) · [Before (L9089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9089)

```diff
-           return null !== ii && void 0 !== ii && Number.isFinite(ii) ? `${kG(ii,ui)}%` : qG
+           return null !== ZZ && void 0 !== ZZ && Number.isFinite(ZZ) ? `${Er(ZZ,fZ)}%` : er
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9095` → after: `L9053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR9053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L9053) · [Before (L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9095)

```diff
-           return `${Ui>0?"+":""}${Ui}%`
+           return `${QZ>0?"+":""}${QZ}%`
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9127-L9128` → after: `L9085-L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR9085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L9085-L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L9085-L9086) · [Before (L9127-L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9127-L9128)

```diff
-           const Ri = void 0 === Ui.note ? "" : ` (${Ui.note})`;
-           if (ei >= gG) return `better, ${kG(ei,ei<10?1:0)} times the median${Ri}`;
+           const sZ = void 0 === QZ.note ? "" : ` (${QZ.note})`;
+           if (aZ >= Xr) return `better, ${Er(aZ,aZ<10?1:0)} times the median${sZ}`;
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9130` → after: `L9088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR9088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L9088) · [Before (L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9130)

```diff
-           return ei > 1 ? `better, ${Wi}% ${Ui.more}${Ri}` : `worse, ${Wi}% ${Ui.less}${Ri}`
+           return aZ > 1 ? `better, ${GZ}% ${QZ.more}${sZ}` : `worse, ${GZ}% ${QZ.less}${sZ}`
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9145` → after: `L9103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR9103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L9103) · [Before (L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9145)

```diff
-           return ui === qG ? `median custom game: ${ii}` : `median custom game: ${ii}; this game is ${ui}`
+           return fZ === er ? `median custom game: ${ZZ}` : `median custom game: ${ZZ}; this game is ${fZ}`
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L9151` → after: `L9109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR9109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L9109) · [Before (L9151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/118.js#L9151)

```diff
-           return ii.length <= 1 ? null !== (ui = ii[0]) && void 0 !== ui ? ui : "" : `${ii.slice(0,-1).join(", ")} ${Ui} ${ii[ii.length-1]}`
+           return ZZ.length <= 1 ? null !== (fZ = ZZ[0]) && void 0 !== fZ ? fZ : "" : `${ZZ.slice(0,-1).join(", ")} ${QZ} ${ZZ[ZZ.length-1]}`
```
