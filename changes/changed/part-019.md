# Changed — Bundle Modifications Report (Part 019 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `19 / 117` (**416** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (2945 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1364. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15335` → after: `L15361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15361) · [Before (L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15335)

```diff
-                     score: nf * bf
+                     score: Bx * Kx
```

#### 1365. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15339-L15344` → after: `L15365-L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15365-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15365-L15370) · [Before (L15339-L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15339-L15344)

```diff
-                 function Hr(ff, tf, If, bf, ef, Lf) {
-                   if (If.length < Vr || If[0].players < bf) return null;
-                   const nf = If.slice(1).flatMap(((ff, tf) => {
-                     const Lf = If[tf],
-                       nf = ef > 0 ? Math.min(Lf.players, ef) : Lf.players;
-                     return Lf.players >= bf ? [(1 - Math.min(1, ff.players / Lf.players) - yr) * nf] : []
+                 function Wa(xx, Ex, Hx, Kx, rx, vx) {
+                   if (Hx.length < na || Hx[0].players < Kx) return null;
+                   const Bx = Hx.slice(1).flatMap(((xx, Ex) => {
+                     const vx = Hx[Ex],
+                       Bx = rx > 0 ? Math.min(vx.players, rx) : vx.players;
+                     return vx.players >= Kx ? [(1 - Math.min(1, xx.players / vx.players) - Xa) * Bx] : []
```

#### 1366. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15348-L15365` → after: `L15374-L15391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15374-L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15374-L15391) · [Before (L15348-L15365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15348-L15365)

```diff
-                     eventType: ff,
-                     order: tf,
-                     values: If.slice(0, jr),
-                     hasMore: If.length > jr,
-                     selection: Lf,
-                     score: Math.max(0, ...nf)
-                   }
-                 }
- 
-                 function fT(ff, tf, If) {
-                   var bf, ef, Lf, nf;
-                   const Ef = null !== (bf = null === (ef = ff.stats) || void 0 === ef ? void 0 : ef.rankingWindow.uniquePlayers) && void 0 !== bf ? bf : 0,
-                     af = null !== (Lf = null === (nf = tf.dropoff) || void 0 === nf ? void 0 : nf.mostAboveMedian) && void 0 !== Lf ? Lf : null;
-                   if (null === af || Ef < If) return null;
-                   const df = sX(af);
-                   if (null === df.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+                     eventType: xx,
+                     order: Ex,
+                     values: Hx.slice(0, wa),
+                     hasMore: Hx.length > wa,
+                     selection: vx,
+                     score: Math.max(0, ...Bx)
+                   }
+                 }
+ 
+                 function ia(xx, Ex, Hx) {
+                   var Kx, rx, vx, Bx;
+                   const ox = null !== (Kx = null === (rx = xx.stats) || void 0 === rx ? void 0 : rx.rankingWindow.uniquePlayers) && void 0 !== Kx ? Kx : 0,
+                     fx = null !== (vx = null === (Bx = Ex.dropoff) || void 0 === Bx ? void 0 : Bx.mostAboveMedian) && void 0 !== vx ? vx : null;
+                   if (null === fx || ox < Hx) return null;
+                   const cx = oj(fx);
+                   if (null === cx.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1367. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15367-L15370` → after: `L15393-L15396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15393-L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15393-L15396) · [Before (L15367-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15367-L15370)

```diff
-                     minute: df.minute,
-                     ended: df.endedPercent,
-                     typicalEnded: df.medianEndedPercent,
-                     score: sf / 100 * Ef
+                     minute: cx.minute,
+                     ended: cx.endedPercent,
+                     typicalEnded: cx.medianEndedPercent,
+                     score: Tx / 100 * ox
```

#### 1368. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15374-L15375` → after: `L15400-L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15400-L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15400-L15401) · [Before (L15374-L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15374-L15375)

```diff
-                 function tT(ff, tf) {
-                   const If = 1 === ff.events.filter((ff => ff.eventType === tf.eventType)).length;
+                 function za(xx, Ex) {
+                   const Hx = 1 === xx.events.filter((xx => xx.eventType === Ex.eventType)).length;
```

#### 1369. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15377-L15379` → after: `L15403-L15405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15403-L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15403-L15405) · [Before (L15377-L15379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15377-L15379)

```diff
-                     gameCategory: ff.gameCategoryId,
-                     eventType: tf.eventType,
-                     eventValue: If ? null : tf.eventValue
+                     gameCategory: xx.gameCategoryId,
+                     eventType: Ex.eventType,
+                     eventValue: Hx ? null : Ex.eventValue
```

#### 1370. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15383-L15387` → after: `L15409-L15413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15409-L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15409-L15413) · [Before (L15383-L15387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15383-L15387)

```diff
-                 function IT(ff, tf) {
-                   var If, bf;
-                   const ef = null !== (If = null === (bf = ff.stats) || void 0 === bf ? void 0 : bf.rankingWindow.uniquePlayers) && void 0 !== If ? If : 0,
-                     Lf = [...ff.heatmaps].sort(((ff, tf) => tf.players.totalCount - ff.players.totalCount))[0];
-                   if (void 0 === Lf || ef < tf) return null;
+                 function Na(xx, Ex) {
+                   var Hx, Kx;
+                   const rx = null !== (Hx = null === (Kx = xx.stats) || void 0 === Kx ? void 0 : Kx.rankingWindow.uniquePlayers) && void 0 !== Hx ? Hx : 0,
+                     vx = [...xx.heatmaps].sort(((xx, Ex) => Ex.players.totalCount - xx.players.totalCount))[0];
+                   if (void 0 === vx || rx < Ex) return null;
```

#### 1371. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15389-L15396` → after: `L15415-L15422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15415-L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15415-L15422) · [Before (L15389-L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15389-L15396)

```diff
-                     areas: nf,
-                     total: Ef
-                   } = Vo(Lf.players), af = nf[0];
-                   if (void 0 === af || Ef <= 0 || af.count / Ef < vr) return null;
-                   const df = ff => ({
-                       x: ff.x,
-                       z: ff.z,
-                       y: ff.busiestY
+                     areas: Bx,
+                     total: ox
+                   } = QY(vx.players), fx = Bx[0];
+                   if (void 0 === fx || ox <= 0 || fx.count / ox < Va) return null;
+                   const cx = xx => ({
+                       x: xx.x,
+                       z: xx.z,
+                       y: xx.busiestY
```

#### 1372. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15398` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15424) · [Before (L15398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15398)

```diff
-                     sf = af.count / Ef;
+                     Tx = fx.count / ox;
```

#### 1373. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15401-L15406` → after: `L15427-L15432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15427-L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15427-L15432) · [Before (L15401-L15406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15401-L15406)

```diff
-                     category: Lf.gameCategoryId,
-                     square: df(af),
-                     share: sf,
-                     next: nf.slice(1, 1 + Gr).filter((ff => ff.count / Ef >= Nr)).map((ff => ({
-                       square: df(ff),
-                       share: ff.count / Ef
+                     category: vx.gameCategoryId,
+                     square: cx(fx),
+                     share: Tx,
+                     next: Bx.slice(1, 1 + la).filter((xx => xx.count / ox >= Ia)).map((xx => ({
+                       square: cx(xx),
+                       share: xx.count / ox
```

#### 1374. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15409` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15435) · [Before (L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15409)

```diff
-                       gameCategory: Lf.gameCategoryId,
+                       gameCategory: vx.gameCategoryId,
```

#### 1375. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15413-L15428` → after: `L15439-L15454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15439-L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15439-L15454) · [Before (L15413-L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15413-L15428)

```diff
-                     score: (sf - vr) * ef
-                   }
-                 }
-                 const bT = /^(?:checkpoint|wave|island|zone|level)s?$/, eT = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-                 function LT(ff, tf) {
-                   var If, bf, ef, Lf;
-                   if (! function(ff) {
-                       var tf, If, bf, ef;
-                       const Lf = ff.worldCode;
-                       return [...(null !== (tf = null === Lf || void 0 === Lf ? void 0 : Lf.functions) && void 0 !== tf ? tf : []).map((ff => ff.name)), ...(null !== (If = null === Lf || void 0 === Lf ? void 0 : Lf.constants) && void 0 !== If ? If : []).map((ff => ff.name)), ...( … [truncated]
-                     }(ff)) return null;
-                   const nf = ff.heatmaps.some((ff => ff.players.totalCount > 0 || ff.events.some((ff => ff.heatmap.totalCount > 0)))),
-                     Ef = ff.missing.some((ff => Pr.test(ff)));
-                   if ((null !== (If = null === (bf = ff.flow) || void 0 === bf ? void 0 : bf.edges.length) && void 0 !== If ? If : 0) > 0 || tf.progressions.length > 0 || nf || Ef) return null;
-                   const af = Object.values(null !== (ef = null === (Lf = ff.playerTotals) || void 0 === Lf ? void 0 : Lf.playerTotals) && void 0 !== ef ? ef : {}).flatMap((ff => Object.keys(ff)));
+                     score: (Tx - Va) * rx
+                   }
+                 }
+                 const Ca = /^(?:checkpoint|wave|island|zone|level)s?$/, sa = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+                 function xR(xx, Ex) {
+                   var Hx, Kx, rx, vx;
+                   if (! function(xx) {
+                       var Ex, Hx, Kx, rx;
+                       const vx = xx.worldCode;
+                       return [...(null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.functions) && void 0 !== Ex ? Ex : []).map((xx => xx.name)), ...(null !== (Hx = null === vx || void 0 === vx ? void 0 : vx.constants) && void 0 !== Hx ? Hx : []).map((xx => xx.name)), ...( … [truncated]
+                     }(xx)) return null;
+                   const Bx = xx.heatmaps.some((xx => xx.players.totalCount > 0 || xx.events.some((xx => xx.heatmap.totalCount > 0)))),
+                     ox = xx.missing.some((xx => Fa.test(xx)));
+                   if ((null !== (Hx = null === (Kx = xx.flow) || void 0 === Kx ? void 0 : Kx.edges.length) && void 0 !== Hx ? Hx : 0) > 0 || Ex.progressions.length > 0 || Bx || ox) return null;
+                   const fx = Object.values(null !== (rx = null === (vx = xx.playerTotals) || void 0 === vx ? void 0 : vx.playerTotals) && void 0 !== rx ? rx : {}).flatMap((xx => Object.keys(xx)));
```

#### 1376. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15431` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15457) · [Before (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15431)

```diff
-                     line: iu(ff.worldCode, af),
+                     line: MZ(xx.worldCode, fx),
```

#### 1377. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15436-L15449` → after: `L15462-L15475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15462-L15475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15462-L15475) · [Before (L15436-L15449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15436-L15449)

```diff
-                 function nT(ff) {
-                   var tf, If, bf, ef;
-                   const Lf = Jo(ff),
-                     nf = null !== (tf = null === (If = ff.stats) || void 0 === If ? void 0 : If.rankingWindow.uniquePlayers) && void 0 !== tf ? tf : 0,
-                     Ef = nf >= Sr && nf < Ar,
-                     af = Ef ? Sr : Ar,
-                     df = function(ff, tf) {
-                       return ff.flatMap((ff => {
-                         const If = Fr(ff, tf);
-                         if (null === If) return [];
-                         const bf = ff.later.map((ff => Fr(ff, tf))).filter((ff => null !== ff && ff.lost >= If.lost * xr)).sort(((ff, tf) => tf.lost - ff.lost))[0];
-                         return [void 0 === bf ? If : {
-                           ...If,
-                           next: bf
+                 function ER(xx) {
+                   var Ex, Hx, Kx, rx;
+                   const vx = jY(xx),
+                     Bx = null !== (Ex = null === (Hx = xx.stats) || void 0 === Hx ? void 0 : Hx.rankingWindow.uniquePlayers) && void 0 !== Ex ? Ex : 0,
+                     ox = Bx >= Qa && Bx < ba,
+                     fx = ox ? Qa : ba,
+                     cx = function(xx, Ex) {
+                       return xx.flatMap((xx => {
+                         const Hx = Oa(xx, Ex);
+                         if (null === Hx) return [];
+                         const Kx = xx.later.map((xx => Oa(xx, Ex))).filter((xx => null !== xx && xx.lost >= Hx.lost * Ua)).sort(((xx, Ex) => Ex.lost - xx.lost))[0];
+                         return [void 0 === Kx ? Hx : {
+                           ...Hx,
+                           next: Kx
```

#### 1378. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15451-L15456` → after: `L15477-L15482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15477-L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15477-L15482) · [Before (L15451-L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15451-L15456)

```diff
-                       })).sort(((ff, tf) => tf.score - ff.score)).slice(0, Zr)
-                     }([...qr(ff, Lf, af), ...pr(ff, af)], af),
-                     sf = null !== (bf = Ef ? function(ff, tf, If) {
-                       var bf, ef;
-                       const Lf = cX(null !== (bf = null === (ef = ff.playerTotals) || void 0 === ef ? void 0 : ef.playerTotals) && void 0 !== bf ? bf : {}, tf)[0];
-                       if (void 0 === Lf) return null;
+                       })).sort(((xx, Ex) => Ex.score - xx.score)).slice(0, ya)
+                     }([...ea(xx, vx, fx), ...La(xx, fx)], fx),
+                     Tx = null !== (Kx = ox ? function(xx, Ex, Hx) {
+                       var Kx, rx;
+                       const vx = Bj(null !== (Kx = null === (rx = xx.playerTotals) || void 0 === rx ? void 0 : rx.playerTotals) && void 0 !== Kx ? Kx : {}, Ex)[0];
+                       if (void 0 === vx) return null;
```

#### 1379. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15458-L15459` → after: `L15484-L15485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15484-L15485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15484-L15485) · [Before (L15458-L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15458-L15459)

```diff
-                         eventType: nf
-                       } = Lf, Ef = Lf.values.map((ff => {
+                         eventType: Bx
+                       } = vx, ox = vx.values.map((xx => {
```

#### 1380. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15461-L15463` → after: `L15487-L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15487-L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15487-L15489) · [Before (L15461-L15463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15461-L15463)

```diff
-                           value: tf,
-                           players: If
-                         } = ff;
+                           value: Ex,
+                           players: Hx
+                         } = xx;
```

#### 1381. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15465-L15466` → after: `L15491-L15492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15491-L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15491-L15492) · [Before (L15465-L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15465-L15466)

```diff
-                           name: Mr(nf, tf),
-                           players: If
+                           name: Ma(Bx, Ex),
+                           players: Hx
```

#### 1382. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15468-L15470` → after: `L15494-L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15494-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15494-L15496) · [Before (L15468-L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15468-L15470)

```diff
-                       })), af = {
-                         gameCategory: Lf.gameCategory,
-                         eventType: nf,
+                       })), fx = {
+                         gameCategory: vx.gameCategory,
+                         eventType: Bx,
```

#### 1383. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15472-L15474` → after: `L15498-L15500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15498-L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15498-L15500) · [Before (L15472-L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15472-L15474)

```diff
-                       }, df = Hr(nf, "number", Ef, tf, If, af), sf = Lf.steps.filter((ff => ff.from.players >= ir && 1 - ff.share > yr)).sort(((ff, tf) => ff.share - tf.share || tf.lost - ff.lost))[0];
-                       return "ladder" !== (null === df || void 0 === df ? void 0 : df.kind) || void 0 === sf ? df : {
-                         ...df,
+                       }, cx = Wa(Bx, "number", ox, Ex, Hx, fx), Tx = vx.steps.filter((xx => xx.from.players >= ka && 1 - xx.share > Xa)).sort(((xx, Ex) => xx.share - Ex.share || Ex.lost - xx.lost))[0];
+                       return "ladder" !== (null === cx || void 0 === cx ? void 0 : cx.kind) || void 0 === Tx ? cx : {
+                         ...cx,
```

#### 1384. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15476-L15480` → after: `L15502-L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15502-L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15502-L15506) · [Before (L15476-L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15476-L15480)

```diff
-                           from: Mr(nf, sf.from.value),
-                           to: Mr(nf, sf.to.value),
-                           fromPlayers: sf.from.players,
-                           reached: sf.reached,
-                           isOrLater: sf.reached > sf.to.players
+                           from: Ma(Bx, Tx.from.value),
+                           to: Ma(Bx, Tx.to.value),
+                           fromPlayers: Tx.from.players,
+                           reached: Tx.reached,
+                           isOrLater: Tx.reached > Tx.to.players
```

#### 1385. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15483-L15489` → after: `L15509-L15515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15509-L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15509-L15515) · [Before (L15483-L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15483-L15489)

```diff
-                     }(ff, af, nf) : null) && void 0 !== bf ? bf : 0 === df.length ? function(ff, tf, If) {
-                       var bf, ef;
-                       let Lf = null;
-                       return Ds(null !== (bf = null === (ef = ff.playerTotals) || void 0 === ef ? void 0 : ef.playerTotals) && void 0 !== bf ? bf : {}, ((ff, bf, ef) => {
-                         if (!Rr.test(bf)) return;
-                         const nf = Hr(bf, "players", Object.entries(ef).map((ff => {
-                           let [tf, If] = ff;
+                     }(xx, fx, Bx) : null) && void 0 !== Kx ? Kx : 0 === cx.length ? function(xx, Ex, Hx) {
+                       var Kx, rx;
+                       let vx = null;
+                       return cp(null !== (Kx = null === (rx = xx.playerTotals) || void 0 === rx ? void 0 : rx.playerTotals) && void 0 !== Kx ? Kx : {}, ((xx, Kx, rx) => {
+                         if (!Da.test(Kx)) return;
+                         const Bx = Wa(Kx, "players", Object.entries(rx).map((xx => {
+                           let [Ex, Hx] = xx;
```

#### 1386. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15491-L15492` → after: `L15517-L15518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15517-L15518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15517-L15518) · [Before (L15491-L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15491-L15492)

```diff
-                             name: tf,
-                             players: If
+                             name: Ex,
+                             players: Hx
```

#### 1387. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15494-L15496` → after: `L15520-L15522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15520-L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15520-L15522) · [Before (L15494-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15494-L15496)

```diff
-                         })).sort(((ff, tf) => tf.players - ff.players)), tf, If, {
-                           gameCategory: ff,
-                           eventType: bf,
+                         })).sort(((xx, Ex) => Ex.players - xx.players)), Ex, Hx, {
+                           gameCategory: xx,
+                           eventType: Kx,
```

#### 1388. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15499-L15511` → after: `L15525-L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15525-L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15525-L15537) · [Before (L15499-L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15499-L15511)

```diff
-                         "ladder" === (null === nf || void 0 === nf ? void 0 : nf.kind) && (null === Lf || nf.values[0].players > Lf.values[0].players) && (Lf = nf)
-                       })), Lf
-                     }(ff, af, nf) : null,
-                     Df = null === sf ? df : [sf],
-                     zf = fT(ff, Lf, af),
-                     uf = null !== (ef = function(ff, tf) {
-                       var If, bf;
-                       const ef = null !== (If = null === (bf = ff.stats) || void 0 === bf ? void 0 : bf.rankingWindow.uniquePlayers) && void 0 !== If ? If : 0;
-                       if (ef < tf) return null;
-                       let Lf = null;
-                       for (const nf of ff.heatmaps)
-                         for (const If of nf.events) {
-                           if (!Bz(If.eventType) || null !== fs(If.eventType, If.eventValue, ff.worldCode)) continue;
+                         "ladder" === (null === Bx || void 0 === Bx ? void 0 : Bx.kind) && (null === vx || Bx.values[0].players > vx.values[0].players) && (vx = Bx)
+                       })), vx
+                     }(xx, fx, Bx) : null,
+                     px = null === Tx ? cx : [Tx],
+                     hx = ia(xx, vx, fx),
+                     Px = null !== (rx = function(xx, Ex) {
+                       var Hx, Kx;
+                       const rx = null !== (Hx = null === (Kx = xx.stats) || void 0 === Kx ? void 0 : Kx.rankingWindow.uniquePlayers) && void 0 !== Hx ? Hx : 0;
+                       if (rx < Ex) return null;
+                       let vx = null;
+                       for (const Bx of xx.heatmaps)
+                         for (const Hx of Bx.events) {
+                           if (!tP(Hx.eventType) || null !== NT(Hx.eventType, Hx.eventValue, xx.worldCode)) continue;
```

#### 1389. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15513-L15516` → after: `L15539-L15542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15539-L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15539-L15542) · [Before (L15513-L15516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15513-L15516)

```diff
-                             areas: bf,
-                             total: ef
-                           } = Vo(If.heatmap), Ef = bf[0];
-                           void 0 === Ef || ef < tf || Ef.count / ef < vr || null !== Lf && Ef.count <= Lf.count || (Lf = {
+                             areas: Kx,
+                             total: rx
+                           } = QY(Hx.heatmap), ox = Kx[0];
+                           void 0 === ox || rx < Ex || ox.count / rx < Va || null !== vx && ox.count <= vx.count || (vx = {
```

#### 1390. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15518` → after: `L15544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15544) · [Before (L15518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15518)

```diff
-                             category: nf.gameCategoryId,
+                             category: Bx.gameCategoryId,
```

#### 1391. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15520-L15522` → after: `L15546-L15548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15546-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15546-L15548) · [Before (L15520-L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15520-L15522)

```diff
-                               x: Ef.x,
-                               z: Ef.z,
-                               y: Ef.busiestY
+                               x: ox.x,
+                               z: ox.z,
+                               y: ox.busiestY
```

#### 1392. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15524-L15527` → after: `L15550-L15553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15550-L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15550-L15553) · [Before (L15524-L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15524-L15527)

```diff
-                             count: Ef.count,
-                             total: ef,
-                             death: "" === If.eventValue ? null : `${If.eventType}: ${If.eventValue}`,
-                             selection: tT(nf, If)
+                             count: ox.count,
+                             total: rx,
+                             death: "" === Hx.eventValue ? null : `${Hx.eventType}: ${Hx.eventValue}`,
+                             selection: za(Bx, Hx)
```

#### 1393. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15530-L15532` → after: `L15556-L15558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15556-L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15556-L15558) · [Before (L15530-L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15530-L15532)

```diff
-                       return null === Lf ? null : {
-                         ...Lf,
-                         score: (Lf.count / Lf.total - vr) * ef
+                       return null === vx ? null : {
+                         ...vx,
+                         score: (vx.count / vx.total - Va) * rx
```

#### 1394. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15534-L15545` → after: `L15560-L15571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15560-L15571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15560-L15571) · [Before (L15534-L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15534-L15545)

```diff
-                     }(ff, af)) && void 0 !== ef ? ef : IT(ff, af),
-                     Xf = null !== zf && (0 === Df.length || zf.score > Df[0].score) ? [zf, ...Df] : Df,
-                     of = (null === uf ? Xf : [...Xf, uf]).map((ff => Ef ? {
-                       ...ff,
-                       fewPlayers: nf
-                     } : ff)),
-                     Cf = LT(ff, Lf);
-                   return null === Cf ? of : [...of, Cf]
-                 }
- 
-                 function ET(ff) {
-                   return ` ${ff.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const aT=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function dT(ff,tf){const If=ET(tf);switch(ff.kind){case"step":{const tf=function(ff){var tf,If;return nu … [truncated]
+                     }(xx, fx)) && void 0 !== rx ? rx : Na(xx, fx),
+                     Zx = null !== hx && (0 === px.length || hx.score > px[0].score) ? [hx, ...px] : px,
+                     jx = (null === Px ? Zx : [...Zx, Px]).map((xx => ox ? {
+                       ...xx,
+                       fewPlayers: Bx
+                     } : xx)),
+                     Yx = xR(xx, vx);
+                   return null === Yx ? jx : [...jx, Yx]
+                 }
+ 
+                 function HR(xx) {
+                   return ` ${xx.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const KR=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function rR(xx,Ex){const Hx=HR(Ex);switch(xx.kind){case"step":{const Ex=function(xx){var Ex,Hx;return nu … [truncated]
```

#### 1395. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15547` → after: `L15573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15573) · [Before (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15547)

```diff
-                     tf[1]
+                     Ex[1]
```

#### 1396. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15550` → after: `L15576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15576) · [Before (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15550)

```diff
-                     tf[2]
+                     Ex[2]
```

#### 1397. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15552` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15578) · [Before (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15552)

```diff
-                   `]}(ff).some((ff=>function(ff,tf){const If=ET(tf).trim();return""!==If&&ff.includes(`
+                   `]}(xx).some((xx=>function(xx,Ex){const Hx=HR(Ex).trim();return""!==Hx&&xx.includes(`
```

#### 1398. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15554` → after: `L15580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15580) · [Before (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15554)

```diff
-                     If
+                     Hx
```

#### 1399. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15556` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15582) · [Before (L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15556)

```diff
-                   `)}(If,ff)));return bf(ff.to)||bf(ff.from)&&null!==tf&&If.includes(`
+                   `)}(Hx,xx)));return Kx(xx.to)||Kx(xx.from)&&null!==Ex&&Hx.includes(`
```

#### 1400. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15558` → after: `L15584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15584) · [Before (L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15558)

```diff
-                     tf
+                     Ex
```

#### 1401. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15560` → after: `L15586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15586) · [Before (L15560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15560)

```diff
-                   `)}case"deaths":case"place":{const{square:If}=ff;return function(ff){return[...ff.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ff=>({x:Number(ff[1]),z:Number(ff[2])})))}(tf).some((ff=>function(ff,tf){return ff.x>=tf.x&&ff.x<tf.x+Qo& … [truncated]
+                   `)}case"deaths":case"place":{const{square:Hx}=xx;return function(xx){return[...xx.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((xx=>({x:Number(xx[1]),z:Number(xx[2])})))}(Ex).some((xx=>function(xx,Ex){return xx.x>=Ex.x&&xx.x<Ex.x+RY& … [truncated]
```

#### 1402. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15562` → after: `L15588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15588) · [Before (L15562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15562)

```diff
-                     bf
+                     Kx
```

#### 1403. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15566` → after: `L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15592) · [Before (L15566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15566)

```diff
-                     bf
+                     Kx
```

#### 1404. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15570` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15596) · [Before (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15570)

```diff
-                     bf
+                     Kx
```

#### 1405. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15574` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15600) · [Before (L15574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15574)

```diff
-                     bf
+                     Kx
```

#### 1406. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15578` → after: `L15604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15604) · [Before (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15578)

```diff
-                     ff
+                     xx
```

#### 1407. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15580` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15606) · [Before (L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15580)

```diff
-                   `)))}}}function cT(ff,tf,If){if("young"===If){var bf;const If=[ff.reduce(((ff,tf)=>"unseen"!==tf.kind&&(null===ff||tf.score>ff.score)?tf:ff),null),null!==(bf=ff.find((ff=>"unseen"===ff.kind)))&&void 0!==bf?bf:null].find((ff=>null!==ff&&!dT(ff,tf)));return void 0 … [truncated]
+                   `)))}}}function vR(xx,Ex,Hx){if("young"===Hx){var Kx;const Hx=[xx.reduce(((xx,Ex)=>"unseen"!==Ex.kind&&(null===xx||Ex.score>xx.score)?Ex:xx),null),null!==(Kx=xx.find((xx=>"unseen"===xx.kind)))&&void 0!==Kx?Kx:null].find((xx=>null!==xx&&!rR(xx,Ex)));return void 0 … [truncated]
```

#### 1408. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15582` → after: `L15608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15608) · [Before (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15582)

```diff
-                     ff
+                     xx
```

#### 1409. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15585` → after: `L15611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15611) · [Before (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15585)

```diff
-                     bf[2]
+                     Kx[2]
```

#### 1410. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15589` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15615) · [Before (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15589)

```diff
-                     ff
+                     xx
```

#### 1411. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15592` → after: `L15618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15618) · [Before (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15592)

```diff
-                     tf
+                     Ex
```

#### 1412. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15596` → after: `L15622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15622) · [Before (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15596)

```diff
-                     ff.x
+                     xx.x
```

#### 1413. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15599` → after: `L15625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15625) · [Before (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15599)

```diff
-                     ff.x + If
+                     xx.x + Hx
```

#### 1414. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15601` → after: `L15627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15627) · [Before (L15601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15601)

```diff
-                     ff.z
+                     xx.z
```

#### 1415. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15604` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15630) · [Before (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15604)

```diff
-                     ff.z + If
+                     xx.z + Hx
```

#### 1416. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15607` → after: `L15633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15633) · [Before (L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15607)

```diff
-                     tf ? ` (height y ${ff.y})` : ""
+                     Ex ? ` (height y ${xx.y})` : ""
```

#### 1417. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15611` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15637) · [Before (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15611)

```diff
-                     ff.x + tf
+                     xx.x + Ex
```

#### 1418. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15613` → after: `L15639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15639) · [Before (L15613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15613)

```diff
-                     ff.z + tf
+                     xx.z + Ex
```

#### 1419. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15617` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15643) · [Before (L15617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15617)

```diff
-                     tf("deaths")
+                     Ex("deaths")
```

#### 1420. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15619` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15645) · [Before (L15619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15619)

```diff
-                   `];const If=ff.indexOf(": "),bf=-1===If?null:function(ff){const tf=ff.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ff=>""!==ff));return tf.length>0&&tf.length<=3&&tf.every((ff=>/^[A-Za-z]+$/.test(ff)&&!/^[a-z]{3,}ed$/i.test(ff)&&!XT.test(ff.toLowe … [truncated]
+                   `];const Hx=xx.indexOf(": "),Kx=-1===Hx?null:function(xx){const Ex=xx.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((xx=>""!==xx));return Ex.length>0&&Ex.length<=3&&Ex.every((xx=>/^[A-Za-z]+$/.test(xx)&&!/^[a-z]{3,}ed$/i.test(xx)&&!TR.test(xx.toLowe … [truncated]
```

#### 1421. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15621` → after: `L15647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15647) · [Before (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15621)

```diff
-                     tf("deaths logged as")
+                     Ex("deaths logged as")
```

#### 1422. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15625` → after: `L15651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15651) · [Before (L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15625)

```diff
-                     bf
+                     Kx
```

#### 1423. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15628` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15654) · [Before (L15628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15628)

```diff
-                     tf("deaths")
+                     Ex("deaths")
```

#### 1424. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15632` → after: `L15658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15658) · [Before (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15632)

```diff
-                     ff.to
+                     xx.to
```

#### 1425. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15635` → after: `L15661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15661) · [Before (L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15635)

```diff
-                     If("or later")
+                     Hx("or later")
```

#### 1426. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15639` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15665) · [Before (L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15639)

```diff
-                     En(ff.group)
+                     vB(xx.group)
```

#### 1427. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15641` → after: `L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15667) · [Before (L15641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15641)

```diff
-                     ff.from
+                     xx.from
```

#### 1428. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15644` → after: `L15670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15670) · [Before (L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15644)

```diff
-                     ff.to
+                     xx.to
```

#### 1429. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15648` → after: `L15674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15674) · [Before (L15648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15648)

```diff
-                     an(ff.lost)
+                     BB(xx.lost)
```

#### 1430. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15651` → after: `L15677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15677) · [Before (L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15651)

```diff
-                     If("of the")
+                     Hx("of the")
```

#### 1431. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15654` → after: `L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15680) · [Before (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15654)

```diff
-                     an(ff.fromPlayers)
+                     BB(xx.fromPlayers)
```

#### 1432. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15657` → after: `L15683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15683) · [Before (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15657)

```diff
-                     If("players who reached")
+                     Hx("players who reached")
```

#### 1433. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15660` → after: `L15686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15686) · [Before (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15660)

```diff
-                     ff.from
+                     xx.from
```

#### 1434. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15663` → after: `L15689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15689) · [Before (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15663)

```diff
-                     If("didn't reach")
+                     Hx("didn't reach")
```

#### 1435. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15666` → after: `L15692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15692) · [Before (L15666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15666)

```diff
-                     ef
+                     rx
```

#### 1436. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15668` → after: `L15694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15694) · [Before (L15668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15668)

```diff
-                     af
+                     fx
```

#### 1437. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15671` → after: `L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15697) · [Before (L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15671)

```diff
-                     Lf
+                     vx
```

#### 1438. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15674` → after: `L15700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15700) · [Before (L15674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15674)

```diff
-                     If("in 100 players who get to")
+                     Hx("in 100 players who get to")
```

#### 1439. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15677` → after: `L15703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15703) · [Before (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15677)

```diff
-                     ff.from
+                     xx.from
```

#### 1440. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15680` → after: `L15706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15706) · [Before (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15680)

```diff
-                     If("don't get to")
+                     Hx("don't get to")
```

#### 1441. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15683` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15709) · [Before (L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15683)

```diff
-                     ef
+                     rx
```

#### 1442. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15687` → after: `L15713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15713) · [Before (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15687)

```diff
-                     Lf
+                     vx
```

#### 1443. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15690` → after: `L15716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15716) · [Before (L15690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15690)

```diff
-                     If("of every 100 players who reach")
+                     Hx("of every 100 players who reach")
```

#### 1444. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15693` → after: `L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15719) · [Before (L15693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15693)

```diff
-                     ff.from
+                     xx.from
```

#### 1445. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15695` → after: `L15721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15721) · [Before (L15695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15695)

```diff
-                     an(ff.fromPlayers)
+                     BB(xx.fromPlayers)
```

#### 1446. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15697` → after: `L15723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15723) · [Before (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15697)

```diff
-                     If("don't reach")
+                     Hx("don't reach")
```

#### 1447. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15700` → after: `L15726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15726) · [Before (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15700)

```diff
-                     ef
+                     rx
```

#### 1448. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15702` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15728) · [Before (L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15702)

```diff
-                     an(ff.fromPlayers - ff.lost)
+                     BB(xx.fromPlayers - xx.lost)
```

#### 1449. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15704` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15730) · [Before (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15704)

```diff
-                     af
+                     fx
```

#### 1450. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15708` → after: `L15734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15734) · [Before (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15708)

```diff
-                     Lf
+                     vx
```

#### 1451. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15711` → after: `L15737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15737) · [Before (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15711)

```diff
-                     If("of every 100 players who reach")
+                     Hx("of every 100 players who reach")
```

#### 1452. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15714` → after: `L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15740) · [Before (L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15714)

```diff
-                     ff.from
+                     xx.from
```

#### 1453. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15717` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15743) · [Before (L15717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15717)

```diff
-                     If("don't reach")
+                     Hx("don't reach")
```

#### 1454. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15720` → after: `L15746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15746) · [Before (L15720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15720)

```diff
-                     ef
+                     rx
```

#### 1455. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15722` → after: `L15748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15748) · [Before (L15722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15722)

```diff
-                       an(ff.lost)
+                       BB(xx.lost)
```

#### 1456. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15725` → after: `L15751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15751) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15725)

```diff
-                       If("of")
+                       Hx("of")
```

#### 1457. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15728` → after: `L15754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15754) · [Before (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15728)

```diff
-                       an(ff.fromPlayers)
+                       BB(xx.fromPlayers)
```

#### 1458. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15730` → after: `L15756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15756) · [Before (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15730)

```diff
-                       af
+                       fx
```

#### 1459. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15733` → after: `L15759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15759) · [Before (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15733)

```diff
-                     If("in")
+                     Hx("in")
```

#### 1460. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15736` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15762) · [Before (L15736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15736)

```diff
-                     ff.category
+                     xx.category
```

#### 1461. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15740` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15766) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15740)

```diff
-                     an(ff.count)
+                     BB(xx.count)
```

#### 1462. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15743` → after: `L15769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15769) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15743)

```diff
-                     If("of")
+                     Hx("of")
```

#### 1463. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15746` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15772) · [Before (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15746)

```diff
-                     an(ff.total)
+                     BB(xx.total)
```

#### 1464. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15748` → after: `L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15774) · [Before (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15748)

```diff
-                   `:null,nf=sT(ff.count,ff.total),Ef=oT(ff.death,If);return tf?{label:2*ff.count>ff.total?If("Most deaths"):If("Many deaths"),parts:[null!==Lf&&void 0!==Lf?Lf:`
+                   `:null,Bx=BR(xx.count,xx.total),ox=pR(xx.death,Hx);return Ex?{label:2*xx.count>xx.total?Hx("Most deaths"):Hx("Many deaths"),parts:[null!==vx&&void 0!==vx?vx:`
```

#### 1465. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15750` → after: `L15776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15776) · [Before (L15750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15750)

```diff
-                     nf
+                     Bx
```

#### 1466. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15753` → after: `L15779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15779) · [Before (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15753)

```diff
-                     If("in 100")
+                     Hx("in 100")
```

#### 1467. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15757` → after: `L15783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15783) · [Before (L15757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15757)

```diff
-                     If("happen near")
+                     Hx("happen near")
```

#### 1468. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15760` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15786) · [Before (L15760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15760)

```diff
-                     uT(ff.square)
+                     cR(xx.square)
```

#### 1469. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15763` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15789) · [Before (L15763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15763)

```diff
-                     ef
+                     rx
```

#### 1470. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15767` → after: `L15793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15793) · [Before (L15767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15767)

```diff
-                     If("Death hotspot")
+                     Hx("Death hotspot")
```

#### 1471. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15770` → after: `L15796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15796) · [Before (L15770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15770)

```diff
-                     ef
+                     rx
```

#### 1472. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15772` → after: `L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15798) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15772)

```diff
-                   `,parts:[null!==Lf&&void 0!==Lf?Lf:`
+                   `,parts:[null!==vx&&void 0!==vx?vx:`
```

#### 1473. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15774` → after: `L15800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15800) · [Before (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15774)

```diff
-                     nf
+                     Bx
```

#### 1474. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15777` → after: `L15803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15803) · [Before (L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15777)

```diff
-                     If("of every 100")
+                     Hx("of every 100")
```

#### 1475. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15781` → after: `L15807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15807) · [Before (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15781)

```diff
-                     ef
+                     rx
```

#### 1476. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15784` → after: `L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15810) · [Before (L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15784)

```diff
-                     If("in the past week happened at")
+                     Hx("in the past week happened at")
```

#### 1477. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15787` → after: `L15813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15813) · [Before (L15787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15787)

```diff
-                     zT(ff.square)
+                     fR(xx.square)
```

#### 1478. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15791` → after: `L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15817) · [Before (L15791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15791)

```diff
-                     If("in")
+                     Hx("in")
```

#### 1479. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15794` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15820) · [Before (L15794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15794)

```diff
-                     ff.category
+                     xx.category
```

#### 1480. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15798` → after: `L15824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15824) · [Before (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15798)

```diff
-                     If("near")
+                     Hx("near")
```

#### 1481. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15801` → after: `L15827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15827) · [Before (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15801)

```diff
-                     uT(ff.square)
+                     cR(xx.square)
```

#### 1482. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15804` → after: `L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15830) · [Before (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15804)

```diff
-                     bf
+                     Kx
```

#### 1483. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15806` → after: `L15832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15832) · [Before (L15806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15806)

```diff
-                     ef
+                     rx
```

#### 1484. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15809` → after: `L15835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15835) · [Before (L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15809)

```diff
-                     If("in 100 minutes of play")
+                     Hx("in 100 minutes of play")
```

#### 1485. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15813` → after: `L15839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15839) · [Before (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15813)

```diff
-                     zT(tf, !1)
+                     fR(Ex, !1)
```

#### 1486. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15815` → after: `L15841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15841) · [Before (L15815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15815)

```diff
-                       sT(bf, 1)
+                       BR(Kx, 1)
```

#### 1487. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15818` → after: `L15844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15844) · [Before (L15818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15818)

```diff
-                       If("of 100")
+                       Hx("of 100")
```

#### 1488. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15821` → after: `L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15847) · [Before (L15821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15821)

```diff
-                     If("Busiest place")
+                     Hx("Busiest place")
```

#### 1489. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15824` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15850) · [Before (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15824)

```diff
-                     bf
+                     Kx
```

#### 1490. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15828` → after: `L15854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15854) · [Before (L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15828)

```diff
-                     zT(ff.square)
+                     fR(xx.square)
```

#### 1491. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15830` → after: `L15856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15856) · [Before (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15830)

```diff
-                     If("with")
+                     Hx("with")
```

#### 1492. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15833` → after: `L15859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15859) · [Before (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15833)

```diff
-                     ef
+                     rx
```

#### 1493. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15836` → after: `L15862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15862) · [Before (L15836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15836)

```diff
-                     If("of every 100 minutes played")
+                     Hx("of every 100 minutes played")
```

#### 1494. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15839` → after: `L15865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15865) · [Before (L15839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15839)

```diff
-                     0 === Lf.length ? "" : `; ${If("next busiest")}: ${Lf.join(", ")}`
+                     0 === vx.length ? "" : `; ${Hx("next busiest")}: ${vx.join(", ")}`
```

#### 1495. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15843` → after: `L15869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15869) · [Before (L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15843)

```diff
-                     bf
+                     Kx
```

#### 1496. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15845` → after: `L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15871) · [Before (L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15845)

```diff
-                     an(ef)
+                     BB(rx)
```

#### 1497. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15848` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15874) · [Before (L15848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15848)

```diff
-                     0 === tf ? ` ${If("players")}` : ""
+                     0 === Ex ? ` ${Hx("players")}` : ""
```

#### 1498. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15852` → after: `L15878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15878) · [Before (L15852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15852)

```diff
-                     If("Players per")
+                     Hx("Players per")
```

#### 1499. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15855` → after: `L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15881) · [Before (L15855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15855)

```diff
-                     ff.eventType
+                     xx.eventType
```

#### 1500. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15858` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15884) · [Before (L15858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15858)

```diff
-                     If("event")
+                     Hx("event")
```

#### 1501. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15862` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15888) · [Before (L15862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15862)

```diff
-                     If("Players at each")
+                     Hx("Players at each")
```

#### 1502. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15865` → after: `L15891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15891) · [Before (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15865)

```diff
-                     ff.eventType
+                     xx.eventType
```

#### 1503. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15868` → after: `L15894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15894) · [Before (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15868)

```diff
-                     DT(Lf.from, Lf.to)
+                     oR(vx.from, vx.to)
```

#### 1504. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15871` → after: `L15897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15897) · [Before (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15871)

```diff
-                     Lf.isOrLater ? ` ${If("or later")}` : ""
+                     vx.isOrLater ? ` ${Hx("or later")}` : ""
```

#### 1505. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15874` → after: `L15900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15900) · [Before (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15874)

```diff
-                     If("loses the most")
+                     Hx("loses the most")
```

#### 1506. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15876` → after: `L15902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15902) · [Before (L15876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15876)

```diff
-                     an(Lf.fromPlayers)
+                     BB(vx.fromPlayers)
```

#### 1507. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15879` → after: `L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15905) · [Before (L15879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15879)

```diff
-                     an(Lf.reached)
+                     BB(vx.reached)
```

#### 1508. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15882` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15908) · [Before (L15882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15882)

```diff
-                     If("players")
+                     Hx("players")
```

#### 1509. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15886` → after: `L15912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15912) · [Before (L15886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15886)

```diff
-                     ef
+                     rx
```

#### 1510. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15888` → after: `L15914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15914) · [Before (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15888)

```diff
-                     tf.join(", ")
+                     Ex.join(", ")
```

#### 1511. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15891` → after: `L15917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15917) · [Before (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15891)

```diff
-                     ff.hasMore ? ", \u2026" : ""
+                     xx.hasMore ? ", \u2026" : ""
```

#### 1512. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15894` → after: `L15920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15920) · [Before (L15894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15894)

```diff
-                     nf
+                     Bx
```

#### 1513. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15898` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15924) · [Before (L15898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15898)

```diff
-                     ef
+                     rx
```

#### 1514. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15901` → after: `L15927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15927) · [Before (L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15901)

```diff
-                     If("This line, first inside")
+                     Hx("This line, first inside")
```

#### 1515. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15904` → after: `L15930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15930) · [Before (L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15904)

```diff
-                     If("would log it")
+                     Hx("would log it")
```

#### 1516. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15907` → after: `L15933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15933) · [Before (L15907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15907)

```diff
-                     If("between minute")
+                     Hx("between minute")
```

#### 1517. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15910` → after: `L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15936) · [Before (L15910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15910)

```diff
-                     ff.minute - 1
+                     xx.minute - 1
```

#### 1518. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15913` → after: `L15939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15939) · [Before (L15913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15913)

```diff
-                     If("and")
+                     Hx("and")
```

#### 1519. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15916` → after: `L15942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15942) · [Before (L15916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15916)

```diff
-                     ff.minute
+                     xx.minute
```

#### 1520. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15920` → after: `L15946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15946) · [Before (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15920)

```diff
-                     If("Minute")
+                     Hx("Minute")
```

#### 1521. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15923` → after: `L15949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15949) · [Before (L15923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15923)

```diff
-                     ff.minute
+                     xx.minute
```

#### 1522. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15927` → after: `L15953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15953) · [Before (L15927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15927)

```diff
-                     ff.ended
+                     xx.ended
```

#### 1523. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15930` → after: `L15956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15956) · [Before (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15930)

```diff
-                     If("in 100 plays end")
+                     Hx("in 100 plays end")
```

#### 1524. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15933` → after: `L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15959) · [Before (L15933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15933)

```diff
-                     bf
+                     Kx
```

#### 1525. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15935` → after: `L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15961) · [Before (L15935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15935)

```diff
-                     If("most games")
+                     Hx("most games")
```

#### 1526. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15937` → after: `L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15963) · [Before (L15937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15937)

```diff
-                     ff.typicalEnded
+                     xx.typicalEnded
```

#### 1527. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15940` → after: `L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15966) · [Before (L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15940)

```diff
-                     ff.ended
+                     xx.ended
```

#### 1528. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15943` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15969) · [Before (L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15943)

```diff
-                     If("of every 100 sessions end")
+                     Hx("of every 100 sessions end")
```

#### 1529. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15946` → after: `L15972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15972) · [Before (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15946)

```diff
-                     bf
+                     Kx
```

#### 1530. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15949` → after: `L15975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15975) · [Before (L15949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15949)

```diff
-                     If("in a typical Bloxd game")
+                     Hx("in a typical Bloxd game")
```

#### 1531. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15951` → after: `L15977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15977) · [Before (L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15951)

```diff
-                     ff.typicalEnded
+                     xx.typicalEnded
```

#### 1532. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15954` → after: `L15980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15980) · [Before (L15954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15954)

```diff
-                     If("do")
+                     Hx("do")
```

#### 1533. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15958` → after: `L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15984) · [Before (L15958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15958)

```diff
-                     If("Only")
+                     Hx("Only")
```

#### 1534. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15961` → after: `L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15987) · [Before (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15961)

```diff
-                     an(ff.fewPlayers)
+                     BB(xx.fewPlayers)
```

#### 1535. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15964` → after: `L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15990) · [Before (L15964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15964)

```diff
-                     If("players this week, so this is a hint.")
+                     Hx("players this week, so this is a hint.")
```

#### 1536. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15968` → after: `L15994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15994) · [Before (L15968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15968)

```diff
-                     If("Only")
+                     Hx("Only")
```

#### 1537. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15971` → after: `L15997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L15997) · [Before (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15971)

```diff
-                     an(ff.fewPlayers)
+                     BB(xx.fewPlayers)
```

#### 1538. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15974` → after: `L16000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16000) · [Before (L15974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15974)

```diff
-                     If("players this week, so this is a hint:")
+                     Hx("players this week, so this is a hint:")
```

#### 1539. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15978` → after: `L16004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16004) · [Before (L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15978)

```diff
-                     nf
+                     Bx
```

#### 1540. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15981` → after: `L16007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16007) · [Before (L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15981)

```diff
-                     ef
+                     rx
```

#### 1541. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15983` → after: `L16009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16009) · [Before (L15983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15983)

```diff
-                   `,...Lf]:[nf,...bf.parts]}}function UT(ff,tf){var If,bf;const ef=null!==(If=null===(bf=ff.stats)||void 0===bf?void 0:bf.rankingWindow.uniquePlayers)&&void 0!==If?If:0;return ff.heatmaps.flatMap((If=>If.events.flatMap((bf=>{if(!Bz(bf.eventType)||null!==fs(bf.even … [truncated]
+                   `,...vx]:[Bx,...Kx.parts]}}function ZR(xx,Ex){var Hx,Kx;const rx=null!==(Hx=null===(Kx=xx.stats)||void 0===Kx?void 0:Kx.rankingWindow.uniquePlayers)&&void 0!==Hx?Hx:0;return xx.heatmaps.flatMap((Hx=>Hx.events.flatMap((Kx=>{if(!tP(Kx.eventType)||null!==NT(Kx.even … [truncated]
```

#### 1542. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15985` → after: `L16011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16011) · [Before (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15985)

```diff
-                     bf.eventType
+                     Kx.eventType
```

#### 1543. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15987` → after: `L16013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16013) · [Before (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15987)

```diff
-                     bf.eventValue
+                     Kx.eventValue
```

#### 1544. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15989` → after: `L16015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16015) · [Before (L15989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15989)

```diff
-                   `,selection:tT(If,bf),score:(Ef.count/nf-vr)*ef}]}))))}function JT(ff){var tf,If;if((null!==(tf=null===(If=ff.stats)||void 0===If?void 0:If.rankingWindow.uniquePlayers)&&void 0!==tf?tf:0)<Ar)return[];const bf=fT(ff,Jo(ff),Ar),ef=IT(ff,Ar);return[...null===bf?[]: … [truncated]
+                   `,selection:za(Hx,Kx),score:(ox.count/Bx-Va)*rx}]}))))}function jR(xx){var Ex,Hx;if((null!==(Ex=null===(Hx=xx.stats)||void 0===Hx?void 0:Hx.rankingWindow.uniquePlayers)&&void 0!==Ex?Ex:0)<ba)return[];const Kx=ia(xx,jY(xx),ba),rx=Na(xx,ba);return[...null===Kx?[]: … [truncated]
```

#### 1545. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15991` → after: `L16017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16017) · [Before (L15991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15991)

```diff
-                     tf[If - 1]
+                     Ex[Hx - 1]
```

#### 1546. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15994` → after: `L16020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16020) · [Before (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15994)

```diff
-                     ff
+                     xx
```

#### 1547. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15996` → after: `L16022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16022) · [Before (L15996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15996)

```diff
-                   `])).some((ff=>OT.test(ff)))&&!tf.some((ff=>kT.test(ff)))}(cs(ff.to))&&ff.players>=TT&&ff.players>=ff.fromPlayers*rT));if(1!==ef.length)return null;const[Lf]=ef;return{step:tf.from,fromPlayers:Lf.fromPlayers,event:cs(Lf.to),players:Lf.players}}function BT(ff){re … [truncated]
+                   `])).some((xx=>dR.test(xx)))&&!Ex.some((xx=>GR.test(xx)))}(op(xx.to))&&xx.players>=SR&&xx.players>=xx.fromPlayers*YR));if(1!==rx.length)return null;const[vx]=rx;return{step:Ex.from,fromPlayers:vx.fromPlayers,event:op(vx.to),players:vx.players}}function RR(xx){re … [truncated]
```

#### 1548. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15998-L15999` → after: `L16024-L16025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16024-L16025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16024-L16025) · [Before (L15998-L15999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L15998-L15999)

```diff
-                     nf.params[ef]
-                   })`;return Nu(Lf,nf.callback,nf.params[tf],If,Ef,bf)}}function NT(ff){return tf=>{const If=iu(tf,[]);return null!==If&&ff.test(If.code)?If:null}}const GT=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),ZT=new … [truncated]
+                     Bx.params[rx]
+                   })`;return lZ(vx,Bx.callback,Bx.params[Ex],Hx,ox,Kx)}}function IR(xx){return Ex=>{const Hx=MZ(Ex,[]);return null!==Hx&&xx.test(Hx.code)?Hx:null}}const lR=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),yR=new … [truncated]
```

#### 1549. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16001` → after: `L16027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16027) · [Before (L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16001)

```diff
-                     tf("and")
+                     Ex("and")
```

#### 1550. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16005` → after: `L16031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16031) · [Before (L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16005)

```diff
-                     ff
+                     xx
```

#### 1551. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16008` → after: `L16034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16034) · [Before (L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16008)

```diff
-                     tf
+                     Ex
```

#### 1552. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16010` → after: `L16036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16036) · [Before (L16010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16010)

```diff
-                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function zO(ff,tf){return ff.filter((ff=>ff.fromPlayers>=Math.max(LO,tf*nO)&&1-ff.reached/ff.fromPlayers>eO)).sort(((ff,tf)=>ff.reached/ff.fromPlayers-tf.reached/tf.fromPlayers||tf.fromPlayers-tf.reached … [truncated]
+                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function ft(xx,Ex){return xx.filter((xx=>xx.fromPlayers>=Math.max(xt,Ex*Et)&&1-xx.reached/xx.fromPlayers>sR)).sort(((xx,Ex)=>xx.reached/xx.fromPlayers-Ex.reached/Ex.fromPlayers||Ex.fromPlayers-Ex.reached … [truncated]
```

#### 1553. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16012` → after: `L16038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16038) · [Before (L16012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16012)

```diff
-                     af.from.split(" / ").slice(0, -1).join(" / ")
+                     fx.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1554. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16014` → after: `L16040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16040) · [Before (L16014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16014)

```diff
-                     ff.type
+                     xx.type
```

#### 1555. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16016` → after: `L16042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16042) · [Before (L16016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16016)

```diff
-                   `,bf=null!==(nf=Lf.get(If))&&void 0!==nf?nf:{steps:[],firstPlayers:0,lastFrom:af.from,lastNumber:-1/0};bf.steps.push({from:sO(af.from),to:sO(af.to),fromPlayers:af.fromPlayers,reached:af.players,isEnd:!1}),bf.firstPlayers=Math.max(bf.firstPlayers,af.fromPlayers), … [truncated]
+                   `,Kx=null!==(Bx=vx.get(Hx))&&void 0!==Bx?Bx:{steps:[],firstPlayers:0,lastFrom:fx.from,lastNumber:-1/0};Kx.steps.push({from:Bt(fx.from),to:Bt(fx.to),fromPlayers:fx.fromPlayers,reached:fx.players,isEnd:!1}),Kx.firstPlayers=Math.max(Kx.firstPlayers,fx.fromPlayers), … [truncated]
```

#### 1556. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16018` → after: `L16044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16044) · [Before (L16018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16018)

```diff
-                     tf.type
+                     Ex.type
```

#### 1557. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16021` → after: `L16047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16047) · [Before (L16021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16021)

```diff
-                     tf.value
+                     Ex.value
```

#### 1558. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16023-L16024` → after: `L16049-L16050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16049-L16050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16049-L16050) · [Before (L16023-L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16023-L16024)

```diff
-                   `)})),If=void 0===ff?af.steps:[...af.steps,{from:sO(ff.from),to:sO(ff.to),fromPlayers:ff.fromPlayers,reached:ff.players,isEnd:!0}];If.length>=bO&&af.firstPlayers>=tf&&(null===Ef||af.firstPlayers>Ef.firstPlayers)&&(Ef={steps:If,firstPlayers:af.firstPlayers})}retu … [truncated]
-                     tf.toLocaleString("en-US")
+                   `)})),Hx=void 0===xx?fx.steps:[...fx.steps,{from:Bt(xx.from),to:Bt(xx.to),fromPlayers:xx.fromPlayers,reached:xx.players,isEnd:!0}];Hx.length>=CR&&fx.firstPlayers>=Ex&&(null===ox||fx.firstPlayers>ox.firstPlayers)&&(ox={steps:Hx,firstPlayers:fx.firstPlayers})}retu … [truncated]
+                     Ex.toLocaleString("en-US")
```

#### 1559. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16026` → after: `L16052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16052) · [Before (L16026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16026)

```diff
-                     tf
+                     Ex
```

#### 1560. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16029` → after: `L16055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16055) · [Before (L16029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16029)

```diff
-                     If(ff.fromPlayers)
+                     Hx(xx.fromPlayers)
```

#### 1561. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16032-L16033` → after: `L16058-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16058-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16058-L16059) · [Before (L16032-L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16032-L16033)

```diff
-                     If(ff.reached)
-                   }( ? ![\\d] | [, .]\\ d)`);return(0,gL.g)(tf,bf,(0,gL.l)("\\d,.")).length>0}(ff,If))).slice(0,"young"===bf?0:Ho(bf)?dO:aO)}function rO(ff,tf,If,bf){const ef=Ho(If),Lf=tf[0]===ff.steps[0],nf=bf(Lf?"Hardest steps":"Next hardest steps"),Ef="week"===ff.since?bf("pas … [truncated]
+                     Hx(xx.reached)
+                   }( ? ![\\d] | [, .]\\ d)`);return(0,Wv.f)(Ex,Kx,(0,Wv.n)("\\d,.")).length>0}(xx,Hx))).slice(0,"young"===Kx?0:OY(Kx)?rt:Kt)}function Yt(xx,Ex,Hx,Kx){const rx=OY(Hx),vx=Ex[0]===xx.steps[0],Bx=Kx(vx?"Hardest steps":"Next hardest steps"),ox="week"===xx.since?Kx("pas … [truncated]
```

#### 1562. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16035` → after: `L16061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16061) · [Before (L16035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16035)

```diff
-                     nf
+                     Bx
```

#### 1563. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16037` → after: `L16063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16063) · [Before (L16037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16037)

```diff
-                     Ef
+                     ox
```

#### 1564. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16040` → after: `L16066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16066) · [Before (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16040)

```diff
-                     bf("get to")
+                     Kx("get to")
```

#### 1565. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16043` → after: `L16069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16069) · [Before (L16043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16043)

```diff
-                     tf.to
+                     Ex.to
```

#### 1566. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16047` → after: `L16073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16073) · [Before (L16047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16047)

```diff
-                     ff.isFew ? `${an(Lf)} ${bf("of the")} ${an(tf.fromPlayers)}` : `${nf=Lf,Ef=tf.fromPlayers,String(nf>0?Math.max(1,Math.round(nf/Ef*100)):0)} ${bf("in 100")}`
+                     xx.isFew ? `${BB(vx)} ${Kx("of the")} ${BB(Ex.fromPlayers)}` : `${Bx=vx,ox=Ex.fromPlayers,String(Bx>0?Math.max(1,Math.round(Bx/ox*100)):0)} ${Kx("in 100")}`
```

#### 1567. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16050` → after: `L16076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16076) · [Before (L16050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16050)

```diff
-                     bf("players who get to")
+                     Kx("players who get to")
```

#### 1568. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16053` → after: `L16079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16079) · [Before (L16053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16053)

```diff
-                     tf.from
+                     Ex.from
```

#### 1569. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16056` → after: `L16082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16082) · [Before (L16056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16056)

```diff
-                     bf("don't")
+                     Kx("don't")
```

#### 1570. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16059` → after: `L16085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16085) · [Before (L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16059)

```diff
-                     ef
+                     rx
```

#### 1571. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16063` → after: `L16089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16089) · [Before (L16063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16063)

```diff
-                     Math.round(Lf / tf.fromPlayers * 100)
+                     Math.round(vx / Ex.fromPlayers * 100)
```

#### 1572. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16066` → after: `L16092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16092) · [Before (L16066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16066)

```diff
-                     an(tf.fromPlayers)
+                     BB(Ex.fromPlayers)
```

#### 1573. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16069` → after: `L16095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16095) · [Before (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16069)

```diff
-                     an(tf.reached)
+                     BB(Ex.reached)
```

#### 1574. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16072` → after: `L16098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16098) · [Before (L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16072)

```diff
-                     bf("players")
+                     Kx("players")
```

#### 1575. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16074` → after: `L16100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16100) · [Before (L16074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16074)

```diff
-                       df
+                       cx
```

#### 1576. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16077-L16078` → after: `L16103-L16104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16103-L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16103-L16104) · [Before (L16077-L16078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16077-L16078)

```diff
-                       bf("get no further")
-                     }) `,af]}}))}}const TO=10,OO=.25,kO=.9,KO=20,lO=.15,BO=5,QO=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,YO=3,AO=3,SO=2,VO=5,jO=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
+                       Kx("get no further")
+                     }) `,fx]}}))}}const St=10,dt=.25,Gt=.9,ut=20,Rt=.15,tt=5,At=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,bt=3,Qt=3,nt=2,wt=5,Dt=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
```

#### 1577. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16080` → after: `L16106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16106) · [Before (L16080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16080)

```diff
-                     ff.eventType
+                     xx.eventType
```

#### 1578. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16083` → after: `L16109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16109) · [Before (L16083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16083)

```diff
-                     If
+                     Hx
```

#### 1579. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16085` → after: `L16111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16111) · [Before (L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16085)

```diff
-                   `))})))return null;const tf=Object.fromEntries(ff.values.map((ff=>{let{value:tf,players:If}=ff;return[tf,If]}))),If=cX({[ff.gameCategory]:{[ff.eventType]:tf}},BO)[0];if(void 0===If)return null;const bf=If.steps.filter((ff=>ff.from.players>=BO&&1-ff.share>lO)).so … [truncated]
+                   `))})))return null;const Ex=Object.fromEntries(xx.values.map((xx=>{let{value:Ex,players:Hx}=xx;return[Ex,Hx]}))),Hx=Bj({[xx.gameCategory]:{[xx.eventType]:Ex}},tt)[0];if(void 0===Hx)return null;const Kx=Hx.steps.filter((xx=>xx.from.players>=tt&&1-xx.share>Rt)).so … [truncated]
```

#### 1580. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16087` → after: `L16113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16113) · [Before (L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16087)

```diff
-                     Xf
+                     Zx
```

#### 1581. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16089` → after: `L16115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16115) · [Before (L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16089)

```diff
-                     of
+                     jx
```

#### 1582. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16091` → after: `L16117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16117) · [Before (L16091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16091)

```diff
-                   `);var Xf,of;const Cf="numbers"===df.kind?"eventValues":"spot"===df.kind?"heatmap":"playersPerEvent";return[{name:uf,eventType:tf.eventType,players:Ef,names:yO(tf.eventType,tf.values.map((ff=>{let{value:tf}=ff;return tf}))),valueKeys:tf.values.flatMap((ff=>{let{ … [truncated]
+                   `);var Zx,jx;const Yx="numbers"===cx.kind?"eventValues":"spot"===cx.kind?"heatmap":"playersPerEvent";return[{name:Px,eventType:Ex.eventType,players:ox,names:qt(Ex.eventType,Ex.values.map((xx=>{let{value:Ex}=xx;return Ex}))),valueKeys:Ex.values.flatMap((xx=>{let{ … [truncated]
```

#### 1583. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16093` → after: `L16119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16119) · [Before (L16093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16093)

```diff
-                     zn(tf)
+                     pB(Ex)
```

#### 1584. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16097` → after: `L16123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16123) · [Before (L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16097)

```diff
-                     tf
+                     Ex
```

#### 1585. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16101` → after: `L16127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16127) · [Before (L16101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16101)

```diff
-                     tf
+                     Ex
```

#### 1586. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16105` → after: `L16131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16131) · [Before (L16105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16105)

```diff
-                     tf
+                     Ex
```

#### 1587. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16107` → after: `L16133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16133) · [Before (L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16107)

```diff
-                   es `))}))}function NO(ff,tf){const If=ff.valueKeys.length<=tf.valueKeys.length?ff:tf,bf=new Set(If===ff?tf.valueKeys:ff.valueKeys),ef=If.valueKeys.filter((ff=>bf.has(ff))).length;return ef>0&&2*ef>=If.valueKeys.length}function GO(ff,tf,If){const bf="young"===tf, … [truncated]
+                   es `))}))}function lt(xx,Ex){const Hx=xx.valueKeys.length<=Ex.valueKeys.length?xx:Ex,Kx=new Set(Hx===xx?Ex.valueKeys:xx.valueKeys),rx=Hx.valueKeys.filter((xx=>Kx.has(xx))).length;return rx>0&&2*rx>=Hx.valueKeys.length}function yt(xx,Ex,Hx){const Kx="young"===Ex, … [truncated]
```

#### 1588. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16109` → after: `L16135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16135) · [Before (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16109)

```diff
-                     ZO(ff, bf, Lf, If)
+                     Ut(xx, Kx, vx, Hx)
```

#### 1589. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16113` → after: `L16139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16139) · [Before (L16113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16113)

```diff
-                     an(ef.players)
+                     BB(rx.players)
```

#### 1590. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16116` → after: `L16142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16142) · [Before (L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16116)

```diff
-                     bf("players so far")
+                     Kx("players so far")
```

#### 1591. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16120` → after: `L16146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16146) · [Before (L16120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16120)

```diff
-                     an(ef.players)
+                     BB(rx.players)
```

#### 1592. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16123` → after: `L16149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16149) · [Before (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16123)

```diff
-                     bf("players sent it")
+                     Kx("players sent it")
```

#### 1593. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16126` → after: `L16152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16152) · [Before (L16126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16126)

```diff
-                     If
+                     Hx
```

#### 1594. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16130` → after: `L16156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16156) · [Before (L16130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16130)

```diff
-                     ef
+                     rx
```

#### 1595. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16132` → after: `L16158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16158) · [Before (L16132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16132)

```diff
-                     an(Lf)
+                     BB(vx)
```

#### 1596. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16135` → after: `L16161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16161) · [Before (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16135)

```diff
-                     0 === If || tf ? ` ${bf("players")}` : ""
+                     0 === Hx || Ex ? ` ${Kx("players")}` : ""
```

#### 1597. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16139` → after: `L16165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16165) · [Before (L16139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16139)

```diff
-                     ff.join(", ")
+                     xx.join(", ")
```

#### 1598. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16142` → after: `L16168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16168) · [Before (L16142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16142)

```diff
-                     ef.hasMore ? ", \u2026" : ""
+                     rx.hasMore ? ", \u2026" : ""
```

#### 1599. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16146` → after: `L16172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16172) · [Before (L16146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16146)

```diff
-                     Lf
+                     vx
```

#### 1600. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16148` → after: `L16174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16174) · [Before (L16148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16148)

```diff
-                     If
+                     Hx
```

#### 1601. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16151` → after: `L16177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16177) · [Before (L16151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16151)

```diff
-                     Lf
+                     vx
```

#### 1602. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16153` → after: `L16179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16179) · [Before (L16153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16153)

```diff
-                       If
+                       Hx
```

#### 1603. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16156` → after: `L16182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16182) · [Before (L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16156)

```diff
-                       ef.isFirstAndLast ? "" : `, ${bf("most first")}`
+                       rx.isFirstAndLast ? "" : `, ${Kx("most first")}`
```

#### 1604. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16159` → after: `L16185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16185) · [Before (L16159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16159)

```diff
-                     ef.to
+                     rx.to
```

#### 1605. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16162` → after: `L16188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16188) · [Before (L16162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16162)

```diff
-                     bf("or later")
+                     Kx("or later")
```

#### 1606. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16166` → after: `L16192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16192) · [Before (L16166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16166)

```diff
-                     an(ef.fromPlayers)
+                     BB(rx.fromPlayers)
```

#### 1607. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16169` → after: `L16195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16195) · [Before (L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16169)

```diff
-                     bf("players got to")
+                     Kx("players got to")
```

#### 1608. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16172` → after: `L16198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16198) · [Before (L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16172)

```diff
-                     ef.from
+                     rx.from
```

#### 1609. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16174` → after: `L16200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16200) · [Before (L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16174)

```diff
-                     bf("only")
+                     Kx("only")
```

#### 1610. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16177` → after: `L16203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16203) · [Before (L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16177)

```diff
-                     an(ef.reached)
+                     BB(rx.reached)
```

#### 1611. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16180` → after: `L16206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16206) · [Before (L16180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16180)

```diff
-                     bf("got to")
+                     Kx("got to")
```

#### 1612. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16183` → after: `L16209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16209) · [Before (L16183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16183)

```diff
-                     ff
+                     xx
```

#### 1613. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16185` → after: `L16211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16211) · [Before (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16185)

```diff
-                     If
+                     Hx
```

#### 1614. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16188` → after: `L16214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16214) · [Before (L16188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16188)

```diff
-                     ef.from
+                     rx.from
```

#### 1615. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16191` → after: `L16217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16217) · [Before (L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16191)

```diff
-                     ff
+                     xx
```

#### 1616. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16194` → after: `L16220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16220) · [Before (L16194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16194)

```diff
-                     bf("loses the most")
+                     Kx("loses the most")
```

#### 1617. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16196` → after: `L16222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16222) · [Before (L16196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16196)

```diff
-                     an(ef.fromPlayers)
+                     BB(rx.fromPlayers)
```

#### 1618. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16199` → after: `L16225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16225) · [Before (L16199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16199)

```diff
-                     an(ef.reached)
+                     BB(rx.reached)
```

#### 1619. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16202` → after: `L16228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16228) · [Before (L16202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16202)

```diff
-                     bf("players")
+                     Kx("players")
```

#### 1620. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16204` → after: `L16230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16230) · [Before (L16204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16204)

```diff
-                     If
+                     Hx
```

#### 1621. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16206` → after: `L16232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16232) · [Before (L16206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16206)

```diff
-                     bf("few players")
+                     Kx("few players")
```

#### 1622. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16210` → after: `L16236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16236) · [Before (L16210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16210)

```diff
-                     bf("the usual number is about")
+                     Kx("the usual number is about")
```

#### 1623. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16213` → after: `L16239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16239) · [Before (L16213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16213)

```diff
-                     aL(ef.median)
+                     Bv(rx.median)
```

#### 1624. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16215` → after: `L16241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16241) · [Before (L16215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16215)

```diff
-                     bf("this week")
+                     Kx("this week")
```

#### 1625. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16218` → after: `L16244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16244) · [Before (L16218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16218)

```diff
-                     bf("the middle number this week is")
+                     Kx("the middle number this week is")
```

#### 1626. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16221` → after: `L16247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16247) · [Before (L16221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16221)

```diff
-                     aL(ef.median)
+                     Bv(rx.median)
```

#### 1627. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16223` → after: `L16249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16249) · [Before (L16223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16223)

```diff
-                     bf("and half are between")
+                     Kx("and half are between")
```

#### 1628. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16226` → after: `L16252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16252) · [Before (L16226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16226)

```diff
-                     aL(ef.p25)
+                     Bv(rx.p25)
```

#### 1629. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16229` → after: `L16255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16255) · [Before (L16229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16229)

```diff
-                     bf("and")
+                     Kx("and")
```

#### 1630. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16232` → after: `L16258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16258) · [Before (L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16232)

```diff
-                     aL(ef.p75)
+                     Bv(rx.p75)
```

#### 1631. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16234` → after: `L16260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16260) · [Before (L16234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16234)

```diff
-                       an(ef.players)
+                       BB(rx.players)
```

#### 1632. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16237` → after: `L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16263) · [Before (L16237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16237)

```diff
-                       bf("players")
+                       Kx("players")
```

#### 1633. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16240` → after: `L16266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16266) · [Before (L16240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16240)

```diff
-                       ff
+                       xx
```

#### 1634. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16243` → after: `L16269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16269) · [Before (L16243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16243)

```diff
-                     2 * ef.count > ef.total ? bf("most happen near") : bf("lots happen near")
+                     2 * rx.count > rx.total ? Kx("most happen near") : Kx("lots happen near")
```

#### 1635. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16246` → after: `L16272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16272) · [Before (L16246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16246)

```diff
-                     ef.x + ff
+                     rx.x + xx
```

#### 1636. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16248` → after: `L16274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16274) · [Before (L16248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16248)

```diff
-                     ef.z + ff
+                     rx.z + xx
```

#### 1637. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16250` → after: `L16276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16276) · [Before (L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16250)

```diff
-                     bf("this week")
+                     Kx("this week")
```

#### 1638. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16253-L16256` → after: `L16279-L16282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16279-L16282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16279-L16282) · [Before (L16253-L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16253-L16256)

```diff
-                     function(ff, tf) {
-                       const If = tf > 0 ? Math.round(ff / tf * 100) : 0;
-                       return String(ff > 0 ? Math.max(1, If) : 0)
-                     }(ef.count, ef.total)
+                     function(xx, Ex) {
+                       const Hx = Ex > 0 ? Math.round(xx / Ex * 100) : 0;
+                       return String(xx > 0 ? Math.max(1, Hx) : 0)
+                     }(rx.count, rx.total)
```

#### 1639. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16259` → after: `L16285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16285) · [Before (L16259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16259)

```diff
-                     bf("of every 100 in the past week happened at")
+                     Kx("of every 100 in the past week happened at")
```

#### 1640. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16262` → after: `L16288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16288) · [Before (L16262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16262)

```diff
-                     ef.x
+                     rx.x
```

#### 1641. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16265` → after: `L16291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16291) · [Before (L16265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16265)

```diff
-                     bf("to")
+                     Kx("to")
```

#### 1642. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16268` → after: `L16294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16294) · [Before (L16268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16268)

```diff
-                     ef.x + ff
+                     rx.x + xx
```

#### 1643. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16270` → after: `L16296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16296) · [Before (L16270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16270)

```diff
-                     ef.z
+                     rx.z
```

#### 1644. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16273` → after: `L16299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16299) · [Before (L16273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16273)

```diff
-                     bf("to")
+                     Kx("to")
```

#### 1645. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16276` → after: `L16302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16302) · [Before (L16276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16276)

```diff
-                     ef.z + ff
+                     rx.z + xx
```

#### 1646. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16278-L16280` → after: `L16304-L16306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16304-L16306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16304-L16306) · [Before (L16278-L16280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16278-L16280)

```diff
-                   `}}}If(8587);const xO=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,iO=/(\d+(?:\.\d+)?)\s?%/g,MO=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|d … [truncated]
-                     ",Lk=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${ek}`,"
-                     g "),nk=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+pl … [truncated]
+                   `}}}Hx(8855);const kt=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,Mt=/(\d+(?:\.\d+)?)\s?%/g,Jt=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|d … [truncated]
+                     ",EA=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${xA}`,"
+                     g "),HA=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+pl … [truncated]
```

#### 1647. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16296` → after: `L16322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16322) · [Before (L16296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16296)

```diff
-                     `]$/g,"")})),...(null!==(tf=ff.calls)&&void 0!==tf?tf:[]).flatMap((ff=>{let{strings:tf}=ff;return tf})),...(null!==(If=ff.messages)&&void 0!==If?If:[]).map((ff=>{let{text:tf}=ff;return tf})),...ff.playerText,...ff.events.flatMap((ff=>{let{eventType:tf,values:I … [truncated]
+                     `]$/g,"")})),...(null!==(Ex=xx.calls)&&void 0!==Ex?Ex:[]).flatMap((xx=>{let{strings:Ex}=xx;return Ex})),...(null!==(Hx=xx.messages)&&void 0!==Hx?Hx:[]).map((xx=>{let{text:Ex}=xx;return Ex})),...xx.playerText,...xx.events.flatMap((xx=>{let{eventType:Ex,values:H … [truncated]
```

#### 1648. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16301` → after: `L16327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16327) · [Before (L16301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16301)

```diff
-                     }( ? ![\\w$])`).test(ff)||(0,gL.g)(ff,new RegExp(`
+                     }( ? ![\\w$])`).test(xx)||(0,Wv.f)(xx,new RegExp(`
```

#### 1649. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16305` → after: `L16331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16331) · [Before (L16305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16305)

```diff
-                     s *= ( ? ![ => ])`),gL.n).length>0||Ju(ff,tf)||new RegExp(`( ? : ^ | [{
+                     s *= ( ? ![ => ])`),Wv.p).length>0||YZ(xx,Ex)||new RegExp(`( ? : ^ | [{
```

#### 1650. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16311` → after: `L16337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16337) · [Before (L16311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16311)

```diff
-                         `,"m").test(ff)}const wk=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,Uk=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
+                         `,"m").test(xx)}const PA=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,ZA=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
```

#### 1651. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16328` → after: `L16354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16354) · [Before (L16328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16328)

```diff
-                               const bf = [...tf.playerText, ...(null !== (If = tf.messages) && void 0 !== If ? If : []).map((ff => {
+                               const Kx = [...Ex.playerText, ...(null !== (Hx = Ex.messages) && void 0 !== Hx ? Hx : []).map((xx => {
```

#### 1652. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16337-L16338` → after: `L16363-L16364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16363-L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16363-L16364) · [Before (L16337-L16338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16337-L16338)

```diff
-                                 const ff = null !== (Lf = null !== (nf = null !== (Ef = af[1]) && void 0 !== Ef ? Ef : af[2]) && void 0 !== nf ? nf : af[3]) && void 0 !== Lf ? Lf : af[4];
-                                 for (const [tf] of(0, gL.g)(ff, wk, (0, gL.l)("\\w/:."))) {
+                                 const xx = null !== (vx = null !== (Bx = null !== (ox = fx[1]) && void 0 !== ox ? ox : fx[2]) && void 0 !== Bx ? Bx : fx[3]) && void 0 !== vx ? vx : fx[4];
+                                 for (const [Ex] of(0, Wv.f)(xx, PA, (0, Wv.n)("\\w/:."))) {
```

#### 1653. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16347` → after: `L16373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16373) · [Before (L16347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16347)

```diff
-                               return `(?:${ff.split("|").map((ff=>`[${ff[0].toUpperCase()}${ff[0]}]${ff.slice(1)}`)).join("|")})`
+                               return `(?:${xx.split("|").map((xx=>`[${xx[0].toUpperCase()}${xx[0]}]${xx.slice(1)}`)).join("|")})`
```

#### 1654. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16352` → after: `L16378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16378) · [Before (L16352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16352)

```diff
-                               lk = `${Kk}(?:\\s+(?:${Kk}|\\d{1,3}))*`,
+                               aA = `${uA}(?:\\s+(?:${uA}|\\d{1,3}))*`,
```

#### 1655. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16357-L16359` → after: `L16383-L16385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16383-L16385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16383-L16385) · [Before (L16357-L16359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16357-L16359)

```diff
-                               Sk = new RegExp(`\\b${Ok}\\s+${kk}the\\s+((?:(?:${Ak})\\s+){1,3}(?:[a-z]+\\s+)?(?:${Bk}))\\b`, "gi"),
-                               Vk = new RegExp(`\\b${Ok}\\s+${kk}(?:(the|a|an)\\s+)?(${lk}(?:\\s+(?:${Bk}))?)(?![\\w'\u2019-])`, "g"),
-                               jk = new RegExp(`\\b${Tk("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${lk}(?:\\s+(?:${Bk}))?|(?:( … [truncated]
+                               QA = new RegExp(`\\b${dA}\\s+${GA}the\\s+((?:(?:${bA})\\s+){1,3}(?:[a-z]+\\s+)?(?:${RA}))\\b`, "gi"),
+                               nA = new RegExp(`\\b${dA}\\s+${GA}(?:(the|a|an)\\s+)?(${aA}(?:\\s+(?:${RA}))?)(?![\\w'\u2019-])`, "g"),
+                               wA = new RegExp(`\\b${SA("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${aA}(?:\\s+(?:${RA}))?|(?:( … [truncated]
```

#### 1656. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16371` → after: `L16397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16397) · [Before (L16371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16371)

```diff
-                               return (null !== (tf = null === (If = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(ff)) || void 0 === If ? void 0 : If[1]) && void 0 !== tf ? tf : "").trim()
+                               return (null !== (Ex = null === (Hx = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(xx)) || void 0 === Hx ? void 0 : Hx[1]) && void 0 !== Ex ? Ex : "").trim()
```

#### 1657. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16375` → after: `L16401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16401) · [Before (L16375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16375)

```diff
-                               return ff.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((ff => "" !== ff)).map((ff => ff.length > 4 && ff.endsWith("ies") ? `${ff.slice(0,-3)}y` : ff.length > 3 && /[^s]s$/.test(ff) ? ff.slice(0, -1) : ff))
+                               return xx.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((xx => "" !== xx)).map((xx => xx.length > 4 && xx.endsWith("ies") ? `${xx.slice(0,-3)}y` : xx.length > 3 && /[^s]s$/.test(xx) ? xx.slice(0, -1) : xx))
```

#### 1658. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16379-L16380` → after: `L16405-L16406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16405-L16406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16405-L16406) · [Before (L16379-L16380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16379-L16380)

```diff
-                               const If = tf.map((ff => ff.length > 2 && /[^aeiou]y$/.test(ff) ? `${HL(ff.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(ff) ? `${HL(ff.slice(0,-1))}(?:e?s|e)?` : `${HL(ff)}(?:e?s)?`)).join("[\\s_-]*");
-                               return (0, gL.g)(ff, new RegExp(`${If}(?![a-z\\d])`), (0, gL.l)("a-z\\d")).length > 0
+                               const Hx = Ex.map((xx => xx.length > 2 && /[^aeiou]y$/.test(xx) ? `${Nv(xx.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(xx) ? `${Nv(xx.slice(0,-1))}(?:e?s|e)?` : `${Nv(xx)}(?:e?s)?`)).join("[\\s_-]*");
+                               return (0, Wv.f)(xx, new RegExp(`${Hx}(?![a-z\\d])`), (0, Wv.n)("a-z\\d")).length > 0
```

#### 1659. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16389` → after: `L16415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16415) · [Before (L16389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16389)

```diff
-                                 Lf = new RegExp(`^(?:${Bk})$`).test(ef) && If.length > 1 ? If.slice(0, -1) : If,
+                                 vx = new RegExp(`^(?:${RA})$`).test(rx) && Hx.length > 1 ? Hx.slice(0, -1) : Hx,
```

#### 1660. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16413` → after: `L16439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16439) · [Before (L16413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16413)

```diff
-                               if ((null !== (If = ff.match(/[A-Za-z][\w'-]*/g)) && void 0 !== If ? If : []).length >= 3 && ! function(ff) {
+                               if ((null !== (Hx = xx.match(/[A-Za-z][\w'-]*/g)) && void 0 !== Hx ? Hx : []).length >= 3 && ! function(xx) {
```

#### 1661. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16415` → after: `L16441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16441) · [Before (L16415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16415)

```diff
-                                   const If = null !== (tf = ff.replace(hk, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== tf ? tf : [],
+                                   const Hx = null !== (Ex = xx.replace(gA, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== Ex ? Ex : [],
```

#### 1662. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16422` → after: `L16448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16448) · [Before (L16422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16422)

```diff
-                                   if ((!/^[A-Z]/.test(nf[0]) || vk.test(ff.slice(0, nf.index))) && Wk(tf)) ef(tf, nf.index + nf[0].length - tf.length, null !== (Lf = nf[1]) && void 0 !== Lf ? Lf : null)
+                                   if ((!/^[A-Z]/.test(Bx[0]) || VA.test(xx.slice(0, Bx.index))) && JA(Ex)) rx(Ex, Bx.index + Bx[0].length - Ex.length, null !== (vx = Bx[1]) && void 0 !== vx ? vx : null)
```

#### 1663. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16429` → after: `L16455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16455) · [Before (L16429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16429)

```diff
-                               const If = null !== (tf = xk(ff).pop()) && void 0 !== tf ? tf : "";
+                               const Hx = null !== (Ex = UA(xx).pop()) && void 0 !== Ex ? Ex : "";
```

#### 1664. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16438` → after: `L16464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16464) · [Before (L16438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16438)

```diff
-                                   If.push(null !== (bf = null !== (ef = tf[1]) && void 0 !== ef ? ef : tf[2]) && void 0 !== bf ? bf : tf[3])
+                                   Hx.push(null !== (Kx = null !== (rx = Ex[1]) && void 0 !== rx ? rx : Ex[2]) && void 0 !== Kx ? Kx : Ex[3])
```

#### 1665. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16444` → after: `L16470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16470) · [Before (L16444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16444)

```diff
-                                 If.push(null !== (Lf = nf[1]) && void 0 !== Lf ? Lf : nf[2])
+                                 Hx.push(null !== (vx = Bx[1]) && void 0 !== vx ? vx : Bx[2])
```

#### 1666. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16476` → after: `L16502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16502) · [Before (L16476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16476)

```diff
-                               const If = null !== (tf = xk(ff).pop()) && void 0 !== tf ? tf : "";
+                               const Hx = null !== (Ex = UA(xx).pop()) && void 0 !== Ex ? Ex : "";
```

#### 1667. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16492-L16493` → after: `L16518-L16519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16518-L16519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16518-L16519) · [Before (L16492-L16493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16492-L16493)

```diff
-                                 zf = null === (bf = null === sf ? null !== (ef = null === Df || void 0 === Df ? void 0 : Df[2]) && void 0 !== ef ? ef : null === Df || void 0 === Df ? void 0 : Df[3] : null !== (Lf = null !== (nf = sf[1]) && void 0 !== nf ? nf : sf[2]) && void 0 != … [truncated]
-                                 uf = (null !== (Ef = null !== (af = null === sf || void 0 === sf ? void 0 : sf[4]) && void 0 !== af ? af : null === Df || void 0 === Df ? void 0 : Df[1]) && void 0 !== Ef ? Ef : "").toLowerCase();
+                                 hx = null === (Kx = null === Tx ? null !== (rx = null === px || void 0 === px ? void 0 : px[2]) && void 0 !== rx ? rx : null === px || void 0 === px ? void 0 : px[3] : null !== (vx = null !== (Bx = Tx[1]) && void 0 !== Bx ? Bx : Tx[2]) && void 0 != … [truncated]
+                                 Px = (null !== (ox = null !== (fx = null === Tx || void 0 === Tx ? void 0 : Tx[4]) && void 0 !== fx ? fx : null === px || void 0 === px ? void 0 : px[1]) && void 0 !== ox ? ox : "").toLowerCase();
```

#### 1668. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16497` → after: `L16523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16523) · [Before (L16497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16497)

```diff
-                                 var of, Cf;
+                                 var jx, Yx;
```

#### 1669. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16499` → after: `L16525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16525) · [Before (L16499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16499)

```diff
-                                 return [...tf.names.filter((ff => (0, gL.g)(tf.gameText, new RegExp(`${HL(ff.toLowerCase())}(?![\\w$])`), (0, gL.l)("\\w$")).length > 0)), ...(null !== (of = null === If || void 0 === If ? void 0 : If.events) && void 0 !== of ? of : []).flatMap((ff … [truncated]
+                                 return [...Ex.names.filter((xx => (0, Wv.f)(Ex.gameText, new RegExp(`${Nv(xx.toLowerCase())}(?![\\w$])`), (0, Wv.n)("\\w$")).length > 0)), ...(null !== (jx = null === Hx || void 0 === Hx ? void 0 : Hx.events) && void 0 !== jx ? jx : []).flatMap((xx … [truncated]
```

#### 1670. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16504` → after: `L16530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16530) · [Before (L16504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16504)

```diff
-                                 })), ...(null !== (Cf = null === If || void 0 === If ? void 0 : If.calls) && void 0 !== Cf ? Cf : []).flatMap((ff => {
+                                 })), ...(null !== (Yx = null === Hx || void 0 === Hx ? void 0 : Hx.calls) && void 0 !== Yx ? Yx : []).flatMap((xx => {
```

#### 1671. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16518` → after: `L16544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16544) · [Before (L16518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16518)

```diff
-                               return [...tf.texts, ...(null !== (df = null === If || void 0 === If ? void 0 : If.messages) && void 0 !== df ? df : []).map((ff => {
+                               return [...Ex.texts, ...(null !== (cx = null === Hx || void 0 === Hx ? void 0 : Hx.messages) && void 0 !== cx ? cx : []).map((xx => {
```

#### 1672. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16523` → after: `L16549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16549) · [Before (L16523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16523)

```diff
-                               }))].some((ff => ` ${bK(ff)} `.includes(` ${Xf} `))) ? {
+                               }))].some((xx => ` ${CA(xx)} `.includes(` ${Zx} `))) ? {
```

#### 1673. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16536` → after: `L16562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16562) · [Before (L16536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16536)

```diff
-                               for (const [, bf] of(0, gL.g)(Eu(ff), aK, gL.n)) tf.has(bf) || eu.includes(bf) || If.includes(bf) || If.push(bf);
+                               for (const [, Kx] of(0, Wv.f)(KZ(xx), Kb, Wv.p)) Ex.has(Kx) || xZ.includes(Kx) || Hx.includes(Kx) || Hx.push(Kx);
```

#### 1674. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16552` → after: `L16578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16578) · [Before (L16552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16552)

```diff
-                               if (void 0 === bf || 0 === bf.length || !cK.test(`${null!==ff&&void 0!==ff?ff:""}\n${null!==If&&void 0!==If?If:""}`)) return null;
+                               if (void 0 === Kx || 0 === Kx.length || !vb.test(`${null!==xx&&void 0!==xx?xx:""}\n${null!==Hx&&void 0!==Hx?Hx:""}`)) return null;
```

#### 1675. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16559` → after: `L16585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16585) · [Before (L16559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16559)

```diff
-                                   return null !== (tf = DK[ff.toLowerCase()]) && void 0 !== tf ? tf : Number(ff)
+                                   return null !== (Ex = ob[xx.toLowerCase()]) && void 0 !== Ex ? Ex : Number(xx)
```

#### 1676. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16568` → after: `L16594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16594) · [Before (L16568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16568)

```diff
-                               const Lf = bf.reduce(((ff, tf) => tf.timeMs < ff.timeMs ? tf : ff));
+                               const vx = Kx.reduce(((xx, Ex) => Ex.timeMs < xx.timeMs ? Ex : xx));
```

#### 1677. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16637` → after: `L16663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16663) · [Before (L16637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16637)

```diff
-                               return (0, gL.g)(ff, new RegExp(`${fn(tf)}(?![\\w$])`, "g"), gL.n).flatMap((If => /(?:^|[{,\n])\s*$/.test(ff.slice(0, If.index)) && /^\s*:/.test(ff.slice(If.index + tf.length)) ? [] : [If.index]))
+                               return (0, Wv.f)(xx, new RegExp(`${Cv(Ex)}(?![\\w$])`, "g"), Wv.p).flatMap((Hx => /(?:^|[{,\n])\s*$/.test(xx.slice(0, Hx.index)) && /^\s*:/.test(xx.slice(Hx.index + Ex.length)) ? [] : [Hx.index]))
```

#### 1678. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16695` → after: `L16721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16721) · [Before (L16695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16695)

```diff
-                               const ef = null === (bf = new RegExp(`\\b${ff}\\s*\\(([^()]*)\\)`).exec(tf)) || void 0 === bf ? void 0 : bf[1],
+                               const rx = null === (Kx = new RegExp(`\\b${xx}\\s*\\(([^()]*)\\)`).exec(Ex)) || void 0 === Kx ? void 0 : Kx[1],
```

#### 1679. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16709` → after: `L16735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16735) · [Before (L16709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16709)

```diff
-                                 nf = new Map((null !== (If = tf.functions) && void 0 !== If ? If : []).map((ff => [ff.name, ff]))),
+                                 Bx = new Map((null !== (Hx = Ex.functions) && void 0 !== Hx ? Hx : []).map((xx => [xx.name, xx]))),
```

#### 1680. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16722` → after: `L16748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16748) · [Before (L16722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16722)

```diff
-                                     return [...tf.events, ...null !== (If = tf.messages) && void 0 !== If ? If : [], ...null !== (bf = tf.calls) && void 0 !== bf ? bf : []].some((tf => {
+                                     return [...Ex.events, ...null !== (Hx = Ex.messages) && void 0 !== Hx ? Hx : [], ...null !== (Kx = Ex.calls) && void 0 !== Kx ? Kx : []].some((Ex => {
```

#### 1681. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16744` → after: `L16770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16770) · [Before (L16744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16744)

```diff
-                               const Df = null !== (bf = null === (ef = tf.callbacks.find((ff => ff.name === df))) || void 0 === ef ? void 0 : ef.idNames) && void 0 !== bf ? bf : [];
+                               const px = null !== (Kx = null === (rx = Ex.callbacks.find((xx => xx.name === cx))) || void 0 === rx ? void 0 : rx.idNames) && void 0 !== Kx ? Kx : [];
```

#### 1682. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16781` → after: `L16807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16807) · [Before (L16781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16781)

```diff
-                                 }) : bf || "tick" !== sf || !BK(Ef, af) || 0 !== (null !== (nf = null === Df || void 0 === Df ? void 0 : Df.idNames) && void 0 !== nf ? nf : []).length || /getPlayerIds|\b(?:return|break|continue|function|setTimeout|setInterval)\b|=>/.test(Ef) ? !b … [truncated]
+                                 }) : Kx || "tick" !== Tx || !Rb(ox, fx) || 0 !== (null !== (Bx = null === px || void 0 === px ? void 0 : px.idNames) && void 0 !== Bx ? Bx : []).length || /getPlayerIds|\b(?:return|break|continue|function|setTimeout|setInterval)\b|=>/.test(ox) ? !K … [truncated]
```

#### 1683. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16783` → after: `L16809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16809) · [Before (L16783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16783)

```diff
-                                   const nf = (null !== (bf = If.functions) && void 0 !== bf ? bf : []).find((tf => {
+                                   const Bx = (null !== (Kx = Hx.functions) && void 0 !== Kx ? Kx : []).find((Ex => {
```

#### 1684. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16789-L16790` → after: `L16815-L16816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16815-L16816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16815-L16816) · [Before (L16789-L16790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16789-L16790)

```diff
-                                     Ef = void 0 === nf && /\bplayer\b/.test(null !== (ef = Gc.get(ff)) && void 0 !== ef ? ef : ""),
-                                     af = null !== (Lf = null === nf || void 0 === nf ? void 0 : nf.params) && void 0 !== Lf ? Lf : VK(ff, tf, If);
+                                     ox = void 0 === Bx && /\bplayer\b/.test(null !== (rx = UT.get(xx)) && void 0 !== rx ? rx : ""),
+                                     fx = null !== (vx = null === Bx || void 0 === Bx ? void 0 : Bx.params) && void 0 !== vx ? vx : nb(xx, Ex, Hx);
```

#### 1685. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16794` → after: `L16820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16820) · [Before (L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16794)

```diff
-                                     bf = [...ff.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${fn(tf)}\\s*,`, "g"))];
+                                     Kx = [...xx.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${Cv(Ex)}\\s*,`, "g"))];
```

#### 1686. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16799` → after: `L16825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16825) · [Before (L16799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16799)

```diff
-                                   for (const Lf of tf.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${fn(If)}\\s*,\\s*`, "g"))) bf += `${ff.slice(ef,Lf.index)}api.broadcastMessage(`, ef = Lf.index + Lf[0].length;
+                                   for (const vx of Ex.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${Cv(Hx)}\\s*,\\s*`, "g"))) Kx += `${xx.slice(rx,vx.index)}api.broadcastMessage(`, rx = vx.index + vx[0].length;
```

#### 1687. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16808-L16809` → after: `L16834-L16835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16834-L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16834-L16835) · [Before (L16808-L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16808-L16809)

```diff
-                                   nf = null !== (bf = ff.loopName) && void 0 !== bf ? bf : 1 === ef.playerParams.length ? ef.playerParams[0] : null,
-                                   Ef = null !== nf && new RegExp(`\\bapi\\s*\\.\\s*(?:${oK})\\s*\\(\\s*${fn(nf)}\\s*[,)]`).test(Lf);
+                                   Bx = null !== (Kx = xx.loopName) && void 0 !== Kx ? Kx : 1 === rx.playerParams.length ? rx.playerParams[0] : null,
+                                   ox = null !== Bx && new RegExp(`\\bapi\\s*\\.\\s*(?:${pb})\\s*\\(\\s*${Cv(Bx)}\\s*[,)]`).test(vx);
```

#### 1688. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16817` → after: `L16843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16843) · [Before (L16817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16817)

```diff
-                                     for (const Lf of KK(ff).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${fn(If)}\\s*\\]`, "g"))) {
+                                     for (const vx of ub(xx).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${Cv(Hx)}\\s*\\]`, "g"))) {
```

#### 1689. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16819` → after: `L16845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16845) · [Before (L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16819)

```diff
-                                         If = new RegExp(`(?:^|[^\\w$.])${fn(ff)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(tf);
+                                         Hx = new RegExp(`(?:^|[^\\w$.])${Cv(xx)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(Ex);
```

#### 1690. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16824` → after: `L16850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16850) · [Before (L16824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16824)

```diff
-                                   return void(null !== tf && null !== af && null !== af.cond && (ff.code = [`if (${af.cond}) {`, `${XK}${tf}[${nf}] = true${df}`, ...af.body.map(PK), "}"].join("\n"), ff.flagNames = [tf]))
+                                   return void(null !== Ex && null !== fx && null !== fx.cond && (xx.code = [`if (${fx.cond}) {`, `${Tb}${Ex}[${Bx}] = true${cx}`, ...fx.body.map(Fb), "}"].join("\n"), xx.flagNames = [Ex]))
```

#### 1691. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16829-L16830` → after: `L16855-L16856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16855-L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16855-L16856) · [Before (L16829-L16830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16829-L16830)

```diff
-                                       const ef = new Set(null !== (If = tf.declaredNames) && void 0 !== If ? If : []);
-                                       return null !== (bf = TK.find((tf => !ef.has(tf) && 0 === lK(ff, tf).length))) && void 0 !== bf ? bf : TK[TK.length - 1]
+                                       const rx = new Set(null !== (Hx = Ex.declaredNames) && void 0 !== Hx ? Hx : []);
+                                       return null !== (Kx = Sb.find((Ex => !rx.has(Ex) && 0 === ab(xx, Ex).length))) && void 0 !== Kx ? Kx : Sb[Sb.length - 1]
```

#### 1692. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16832-L16834` → after: `L16858-L16860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16858-L16860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16858-L16860) · [Before (L16832-L16834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16832-L16834)

```diff
-                                     bf = `!${tf}.has(${nf})`,
-                                     Ef = null === af.cond ? bf : `${function(ff){return/\|\||\?(?!\.)/.test(KK(ff))?`(${ff})`:ff}(af.cond)} && ${bf}`;
-                                   return ff.code = [`if (${Ef}) {`, `${XK}${tf}.add(${nf})${df}`, ...af.body.map(PK), "}"].join("\n"), void(ff.once = {
+                                     Kx = `!${Ex}.has(${Bx})`,
+                                     ox = null === fx.cond ? Kx : `${function(xx){return/\|\||\?(?!\.)/.test(ub(xx))?`(${xx})`:xx}(fx.cond)} && ${Kx}`;
+                                   return xx.code = [`if (${ox}) {`, `${Tb}${Ex}.add(${Bx})${cx}`, ...fx.body.map(Fb), "}"].join("\n"), void(xx.once = {
```

#### 1693. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16836` → after: `L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16862) · [Before (L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16836)

```diff
-                                     line: `const ${tf} = new Set()`,
+                                     line: `const ${Ex} = new Set()`,
```

#### 1694. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16842` → after: `L16868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16868) · [Before (L16842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16842)

```diff
-                               }(ef, tf, If), null !== ef.loopName && (ef.code = [`for (const ${ef.loopName} of api.getPlayerIds()) {`, ...AK(ef.code).map(PK), "}"].join("\n"))), ef
+                               }(rx, Ex, Hx), null !== rx.loopName && (rx.code = [`for (const ${rx.loopName} of api.getPlayerIds()) {`, ...bb(rx.code).map(Fb), "}"].join("\n"))), rx
```

#### 1695. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16853-L16854` → after: `L16879-L16880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16879-L16880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16879-L16880) · [Before (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16853-L16854)

```diff
-                               GK = (ff, tf) => `(?<${ff}>${vK})\\s*\\[\\s*(?<${tf}>${vK})\\s*\\]`,
-                               ZK = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${vK})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?) … [truncated]
+                               lb = (xx, Ex) => `(?<${xx}>${Vb})\\s*\\[\\s*(?<${Ex}>${Vb})\\s*\\]`,
+                               yb = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${Vb})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?) … [truncated]
```

#### 1696. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16858-L16859` → after: `L16884-L16885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16884-L16885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16884-L16885) · [Before (L16858-L16859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16858-L16859)

```diff
-                               WK = new RegExp(`^\\s*(?:var|let|const)\\s+(${vK})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${vK})\\s*;?\\s*$`),
-                               qK = new RegExp(`^\\s*(?:var|let|const)\\s+(${vK})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
+                               Jb = new RegExp(`^\\s*(?:var|let|const)\\s+(${Vb})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${Vb})\\s*;?\\s*$`),
+                               eb = new RegExp(`^\\s*(?:var|let|const)\\s+(${Vb})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
```

#### 1697. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16872-L16874` → after: `L16898-L16900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16898-L16900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16898-L16900) · [Before (L16872-L16874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16872-L16874)

```diff
-                               fl = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${GK("checked","checkedId")}\\s*\\)\\s*)?${GK("table","id")}\\s*=\\s*${NK}\\s*(?:;|\\n)\\s*`),
-                               tl = new RegExp(`^(?<now>${NK})\\s*-\\s*(?:${GK("table","id")}|\\(\\s*${GK("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
-                               Il = new RegExp(`^!\\s*${GK("table","id")}$`),
+                               ib = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${lb("checked","checkedId")}\\s*\\)\\s*)?${lb("table","id")}\\s*=\\s*${Ib}\\s*(?:;|\\n)\\s*`),
+                               zb = new RegExp(`^(?<now>${Ib})\\s*-\\s*(?:${lb("table","id")}|\\(\\s*${lb("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
+                               Nb = new RegExp(`^!\\s*${lb("table","id")}$`),
```

#### 1698. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16889` → after: `L16915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16915) · [Before (L16889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16889)

```diff
-                               return null !== (bf = ff.find((ff => !ef.has(ff) && 0 === (0, gL.g)(tf, new RegExp(`${ff}(?![\\w$])`), gL.n).length))) && void 0 !== bf ? bf : null
+                               return null !== (Kx = xx.find((xx => !rx.has(xx) && 0 === (0, Wv.f)(Ex, new RegExp(`${xx}(?![\\w$])`), Wv.p).length))) && void 0 !== Kx ? Kx : null
```

#### 1699. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16899` → after: `L16925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16925) · [Before (L16899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16899)

```diff
-                                 for (const nf of [...ff.callbacks, ...null !== (bf = ff.functions) && void 0 !== bf ? bf : []]) {
+                                 for (const Bx of [...xx.callbacks, ...null !== (Kx = xx.functions) && void 0 !== Kx ? Kx : []]) {
```

#### 1700. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16901` → after: `L16927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16927) · [Before (L16901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16901)

```diff
-                                   for (const ff of null !== (ef = null === (Lf = nf.body) || void 0 === Lf ? void 0 : Lf.next) && void 0 !== ef ? ef : []) {
+                                   for (const xx of null !== (rx = null === (vx = Bx.body) || void 0 === vx ? void 0 : vx.next) && void 0 !== rx ? rx : []) {
```

#### 1701. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16917-L16918` → after: `L16943-L16944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16943-L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16943-L16944) · [Before (L16917-L16918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16917-L16918)

```diff
-                               for (const [Lf, nf] of If)(0, gL.g)(ff, new RegExp(`${Lf}(?![\\w$])`), gL.n).length > 0 && ef.push(nf);
-                               for (const Lf of (0, gL.g)(ff, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${vK})(?![\\w$.[(])`, "g"), gL.n)) ef.push({
+                               for (const [vx, Bx] of Hx)(0, Wv.f)(xx, new RegExp(`${vx}(?![\\w$])`), Wv.p).length > 0 && rx.push(Bx);
+                               for (const vx of (0, Wv.f)(xx, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${Vb})(?![\\w$.[(])`, "g"), Wv.p)) rx.push({
```

#### 1702. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16923` → after: `L16949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16949) · [Before (L16923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16923)

```diff
-                                 for (const tf of (0, gL.g)(ff, new RegExp(`${Lf}\\s*-\\s*(${vK})(?![\\w$.[(])`, "g"), gL.n)) ef.push({
+                                 for (const Ex of (0, Wv.f)(xx, new RegExp(`${vx}\\s*-\\s*(${Vb})(?![\\w$.[(])`, "g"), Wv.p)) rx.push({
```

#### 1703. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16932` → after: `L16958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16958) · [Before (L16932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16932)

```diff
-                                 return `${If} ${tf}`
+                                 return `${Hx} ${Ex}`
```

#### 1704. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16952-L16959` → after: `L16978-L16991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16978-L16991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16978-L16991) · [Before (L16952-L16959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16952-L16959)

```diff
-                               const of = Xf[0], Cf = gK[of [2]], wf = Number(of [1]) * Cf, Uf = If.constants.flatMap((ff => {
-                                 const tf = void 0 === ff.usedIn || (bf = ff.value, (MK.test(bf.trim()) ? bf.split("*").reduce(((ff, tf) => ff * Number(tf.trim())), 1) : null) !== wf) ? null : al(ff.usedIn, If);
-                                 var bf;
-                                 return null !== tf && ff.usedIn.includes(ff.name) ? [{
-                                   name: ff.name,
-                                   ...tf
-                                 }] : []
-                               })), Jf = El(pK[Cf], ff, If), rf = El(FK, ff, If), Tf = "sendMessage" === nf && Cf < gK.m;
+                               const jx = Zx[0],
+                                 Yx = mb[jx[2]],
+                                 Sx = Number(jx[1]) * Yx,
+                                 dx = Hx.constants.flatMap((xx => {
+                                   const Ex = void 0 === xx.usedIn || (Kx = xx.value, (Mb.test(Kx.trim()) ? Kx.split("*").reduce(((xx, Ex) => xx * Number(Ex.trim())), 1) : null) !== Sx) ? null : KQ(xx.usedIn, Hx);
+                                   var Kx;
+                                   return null !== Ex && xx.usedIn.includes(xx.name) ? [{
+                                     name: xx.name,
+                                     ...Ex
+                                   }] : []
+                                 })),
+                                 Gx = HQ(Lb[Yx], xx, Hx),
+                                 ux = HQ(Ob, xx, Hx),
+                                 ax = "sendMessage" === Bx && Yx < mb.m;
```

#### 1705. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16965` → after: `L16997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16997) · [Before (L16965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16965)

```diff
-                               } = Uf[0], lf = sf.slice(0, of.index), Bf = ["" === lf ? null : `${df}${lf}${df}`, Jf, `${df}${sf.slice(of.index+of[1].length)}${df}`].filter((ff => null !== ff)).join(" + ");
+                               } = dx[0], bx = Tx.slice(0, jx.index), Qx = ["" === bx ? null : `${cx}${bx}${cx}`, Gx, `${cx}${Tx.slice(jx.index+jx[1].length)}${cx}`].filter((xx => null !== xx)).join(" + ");
```

#### 1706. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16967` → after: `L16999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L16999) · [Before (L16967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16967)

```diff
-                                 code: [`for (const ${Ef} of api.getPlayerIds()) {`, `${mK}const ${Jf} = Math.ceil((${Of} - (${Kf}.now() - ${kf})) / ${Cf})${uf}`, `${mK}if (${Jf} > 0 && ${rf}[${Ef}] !== ${Jf}) {`, `${mK}${mK}${rf}[${Ef}] = ${Jf}${uf}`, `${mK}${mK}api.${nf}(${Ef},  … [truncated]
+                                 code: [`for (const ${ox} of api.getPlayerIds()) {`, `${qb}const ${Gx} = Math.ceil((${Rx} - (${Ax}.now() - ${tx})) / ${Yx})${Px}`, `${qb}if (${Gx} > 0 && ${ux}[${ox}] !== ${Gx}) {`, `${qb}${qb}${ux}[${ox}] = ${Gx}${Px}`, `${qb}${qb}api.${Bx}(${ox},  … [truncated]
```

#### 1707. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16982` → after: `L17014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17014) · [Before (L16982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16982)

```diff
-                               const af = null === nf ? ff : ff.slice(nf[0].length),
+                               const fx = null === Bx ? xx : xx.slice(Bx[0].length),
```

#### 1708. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16991-L16992` → after: `L17023-L17024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17023-L17024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17023-L17024) · [Before (L16991-L16992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L16991-L16992)

```diff
-                                     table: null !== (If = ef.table) && void 0 !== If ? If : ef.orTable,
-                                     id: null !== (bf = ef.id) && void 0 !== bf ? bf : ef.orId,
+                                     table: null !== (Hx = rx.table) && void 0 !== Hx ? Hx : rx.orTable,
+                                     id: null !== (Kx = rx.id) && void 0 !== Kx ? Kx : rx.orId,
```

#### 1709. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17009` → after: `L17041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17041) · [Before (L17009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17009)

```diff
-                                 id: of,
+                                 id: jx,
```

#### 1710. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17012` → after: `L17044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17044) · [Before (L17012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17012)

```diff
-                               } = Df[0], Uf = zf[0], Jf = (void 0 === Ef || Ef.table === Xf && Ef.id === of) && (void 0 === Uf || Uf.id === of), rf = If.declaredNames.includes(Xf) || If.callbacks.some((ff => {
+                               } = px[0], dx = hx[0], Gx = (void 0 === ox || ox.table === Zx && ox.id === jx) && (void 0 === dx || dx.id === jx), ux = Hx.declaredNames.includes(Zx) || Hx.callbacks.some((xx => {
```

#### 1711. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17023` → after: `L17055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17055) · [Before (L17023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17023)

```diff
-                                 return "tick" === tf && (null !== If && void 0 !== If ? If : []).includes(of)
+                                 return "tick" === Ex && (null !== Hx && void 0 !== Hx ? Hx : []).includes(jx)
```

#### 1712. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17026` → after: `L17058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17058) · [Before (L17026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17026)

```diff
-                               const Of = null !== (bf = null === Uf || void 0 === Uf ? void 0 : Uf.table) && void 0 !== bf ? bf : El(HK, ff, If);
+                               const Rx = null !== (Kx = null === dx || void 0 === dx ? void 0 : dx.table) && void 0 !== Kx ? Kx : HQ(Wb, xx, Hx);
```

#### 1713. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17028` → after: `L17060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17060) · [Before (L17028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17028)

```diff
-                               const kf = new RegExp(`^${Of.replace(/\$/g,"\\$")}\\s*\\[\\s*${of.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
+                               const tx = new RegExp(`^${Rx.replace(/\$/g,"\\$")}\\s*\\[\\s*${jx.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
```

#### 1714. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17040` → after: `L17072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17072) · [Before (L17040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17040)

```diff
-                                 lf = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${of.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
+                                 bx = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${jx.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
```

#### 1715. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17049-L17050` → after: `L17081-L17082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17081-L17082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17081-L17082) · [Before (L17049-L17050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17049-L17050)

```diff
-                                       return (null !== tf && void 0 !== tf ? tf : []).flatMap((ff => null === ff ? [] : [ff]))
-                                     })), ...[...If.callbacks, ...null !== (bf = If.functions) && void 0 !== bf ? bf : []].flatMap((ff => {
+                                       return (null !== Ex && void 0 !== Ex ? Ex : []).flatMap((xx => null === xx ? [] : [xx]))
+                                     })), ...[...Hx.callbacks, ...null !== (Kx = Hx.functions) && void 0 !== Kx ? Kx : []].flatMap((xx => {
```

#### 1716. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17055` → after: `L17087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17087) · [Before (L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17055)

```diff
-                                       return null !== (tf = null === If || void 0 === If ? void 0 : If.locals) && void 0 !== tf ? tf : []
+                                       return null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.locals) && void 0 !== Ex ? Ex : []
```

#### 1717. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17063` → after: `L17095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17095) · [Before (L17063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17063)

```diff
-                                   return (0, gL.g)(KK(ff), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, gL.n).every((ff => {
+                                   return (0, Wv.f)(ub(xx), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, Wv.p).every((xx => {
```

#### 1718. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17067` → after: `L17099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17099) · [Before (L17067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17067)

```diff
-                                 }(ff, of, If)))) return null;
+                                 }(xx, jx, Hx)))) return null;
```

#### 1719. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17070` → after: `L17102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17102) · [Before (L17070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17070)

```diff
-                                 code: [`for (const ${of} of api.getPlayerIds()) {`, `${mK}if (${Xf}[${of}] === undefined) ${Xf}[${of}] = ${uf}${Yf}`, `${mK}if (!${Of}[${of}] && ${uf} - ${Xf}[${of}] ${Cf} ${wf}) {`, `${mK}${mK}${Of}[${of}] = true${Yf}`, ...Bf.map((ff => `${mK}${mK … [truncated]
+                                 code: [`for (const ${jx} of api.getPlayerIds()) {`, `${qb}if (${Zx}[${jx}] === undefined) ${Zx}[${jx}] = ${Px}${wx}`, `${qb}if (!${Rx}[${jx}] && ${Px} - ${Zx}[${jx}] ${Yx} ${Sx}) {`, `${qb}${qb}${Rx}[${jx}] = true${wx}`, ...Qx.map((xx => `${qb}${qb … [truncated]
```

#### 1720. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17078` → after: `L17110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17110) · [Before (L17078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17078)

```diff
-                               return null === ff || null === tf || null === If || void 0 === If || void 0 === If.declaredNames || ff.length > pL || /\/\/|\/\*/.test(ff.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !Sw(ff).isBalanced ? null : null !== (bf = dl(ff, tf, If)) & … [truncated]
+                               return null === xx || null === Ex || null === Hx || void 0 === Hx || void 0 === Hx.declaredNames || xx.length > iv || /\/\/|\/\*/.test(xx.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !bd(xx).isBalanced ? null : null !== (Kx = rQ(xx, Ex, Hx)) & … [truncated]
```

#### 1721. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17142` → after: `L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17174) · [Before (L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17142)

```diff
-                                   const bf = null === (If = new RegExp(`\\b${tf}\\s*\\(([^()]*)\\)`).exec(ff.replace(/[`*]/g, ""))) || void 0 === If ? void 0 : If[1];
+                                   const Kx = null === (Hx = new RegExp(`\\b${Ex}\\s*\\(([^()]*)\\)`).exec(xx.replace(/[`*]/g, ""))) || void 0 === Hx ? void 0 : Hx[1];
```

#### 1722. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17149` → after: `L17181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17181) · [Before (L17149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17149)

```diff
-                                 Ef = [...new Set([...su, ...Lf.filter((ff => rl.attacker.test(ff) || rl.victim.test(ff))), ...Object.keys(Jl), ...(null !== (bf = If.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== bf ? bf : []).filter((ff => rl.attacker.test(ff) || rl.victim.test(ff)))] … [truncated]
+                                 ox = [...new Set([...oZ, ...vx.filter((xx => YQ.attacker.test(xx) || YQ.victim.test(xx))), ...Object.keys(jQ), ...(null !== (Kx = Hx.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Kx ? Kx : []).filter((xx => YQ.attacker.test(xx) || YQ.victim.test(xx)))] … [truncated]
```

#### 1723. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17158` → after: `L17190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17190) · [Before (L17158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17158)

```diff
-                                   return (0, gL.g)(ff, new RegExp(`${tf.replace(/\$/g,"\\$")}(?![\\w$])`, "g"), gL.n).every((If => !/^\s*(?:\?\.|[.[])/.test(ff.slice(If.index + tf.length))))
+                                   return (0, Wv.f)(xx, new RegExp(`${Ex.replace(/\$/g,"\\$")}(?![\\w$])`, "g"), Wv.p).every((Hx => !/^\s*(?:\?\.|[.[])/.test(xx.slice(Hx.index + Ex.length))))
```

#### 1724. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17199` → after: `L17231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17231) · [Before (L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17199)

```diff
-                                 })) || (null !== (bf = If.functions) && void 0 !== bf ? bf : []).some((ff => {
+                                 })) || (null !== (Kx = Hx.functions) && void 0 !== Kx ? Kx : []).some((xx => {
```

#### 1725. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17221` → after: `L17253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17253) · [Before (L17221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17221)

```diff
-                                   return (null !== tf && void 0 !== tf ? tf : []).flatMap((ff => null === ff ? [] : [ff]))
+                                   return (null !== Ex && void 0 !== Ex ? Ex : []).flatMap((xx => null === xx ? [] : [xx]))
```

#### 1726. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17225` → after: `L17257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17257) · [Before (L17225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17225)

```diff
-                                 zf = null === Ef.loopName ? Df : [`${Kl}for (const ${Ef.loopName} of api.getPlayerIds()) {`, ...Df, `${Kl}}`];
+                                 hx = null === ox.loopName ? px : [`${uQ}for (const ${ox.loopName} of api.getPlayerIds()) {`, ...px, `${uQ}}`];
```

#### 1727. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17228` → after: `L17260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17260) · [Before (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17228)

```diff
-                                 code: [`${ef} = (${Ef.params.join(", ")}) => {`, ...zf, "}"].join("\n"),
+                                 code: [`${rx} = (${ox.params.join(", ")}) => {`, ...hx, "}"].join("\n"),
```

#### 1728. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17238` → after: `L17270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17270) · [Before (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17238)

```diff
-                                   return `step:${ff.from}>${ff.to}`;
+                                   return `step:${xx.from}>${xx.to}`;
```

#### 1729. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17240` → after: `L17272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17272) · [Before (L17240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17240)

```diff
-                                   return `deaths:${ff.category}:${null!==(tf=ff.death)&&void 0!==tf?tf:""}:${ff.square.x},${ff.square.z}`;
+                                   return `deaths:${xx.category}:${null!==(Ex=xx.death)&&void 0!==Ex?Ex:""}:${xx.square.x},${xx.square.z}`;
```

#### 1730. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17242` → after: `L17274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17274) · [Before (L17242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17242)

```diff
-                                   return `place:${ff.category}:${ff.square.x},${ff.square.z}`;
+                                   return `place:${xx.category}:${xx.square.x},${xx.square.z}`;
```

#### 1731. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17246` → after: `L17278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17278) · [Before (L17246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17246)

```diff
-                                   return `ladder:${ff.eventType}`;
+                                   return `ladder:${xx.eventType}`;
```

#### 1732. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17257-L17258` → after: `L17289-L17290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17289-L17290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17289-L17290) · [Before (L17257-L17258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17257-L17258)

```diff
-                                   } = ff, bf = ` ${tf.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
-                                   return [`minute ${If}`, `${If} minute`, `${If} minutes`, `${If} min`, ...1 === If ? ["first minute"] : []].some((ff => bf.includes(` ${ff} `)))
+                                   } = xx, Kx = ` ${Ex.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
+                                   return [`minute ${Hx}`, `${Hx} minute`, `${Hx} minutes`, `${Hx} min`, ...1 === Hx ? ["first minute"] : []].some((xx => Kx.includes(` ${xx} `)))
```

#### 1733. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17275` → after: `L17307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17307) · [Before (L17275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17275)

```diff
-                             const Sl = un((() => Promise.all([If.e(113).then((() => If.t(6916, 17))), If.e(112).then((() => If.t(6911, 17)))]).then((ff => {
+                             const QQ = hB((() => Promise.all([Hx.e(113).then((() => Hx.t(7116, 17))), Hx.e(112).then((() => Hx.t(7111, 17)))]).then((xx => {
```

#### 1734. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17288` → after: `L17320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17320) · [Before (L17288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17288)

```diff
-                               Vl = un((() => If.e(116).then((() => If(6929))).then((ff => function(ff) {
+                               nQ = hB((() => Hx.e(116).then((() => Hx(7126))).then((xx => function(xx) {
```

#### 1735. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17322` → after: `L17354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17354) · [Before (L17322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17322)

```diff
-                               return /^-?\d+$/.test(If) ? `${ff.slice(0,tf)} ${If}` : /\d/.test(If) ? If : ff
+                               return /^-?\d+$/.test(Hx) ? `${xx.slice(0,Ex)} ${Hx}` : /\d/.test(Hx) ? Hx : xx
```

#### 1736. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17338` → after: `L17370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17370) · [Before (L17338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17338)

```diff
-                               for (const Lf of (0, gL.g)(ff, Rl, (0, gL.l)("\\w.,"))) {
+                               for (const vx of (0, Wv.f)(xx, DQ, (0, Wv.n)("\\w.,"))) {
```

#### 1737. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17346` → after: `L17378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17378) · [Before (L17346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17346)

```diff
-                                   if ((null !== (bf = null === If || void 0 === If ? void 0 : If.shares.get(nf)) && void 0 !== bf ? bf : []).some((ff => {
+                                   if ((null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.shares.get(Bx)) && void 0 !== Kx ? Kx : []).some((xx => {
```

#### 1738. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17367` → after: `L17399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17399) · [Before (L17367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17367)

```diff
-                                 return (0, gL.g)(If, new RegExp(`${HL(tf.toLowerCase())}(?![\\w])`), (0, gL.l)("\\w")).length > 0 || void 0 !== ef && void 0 !== pl(ff, ef)
+                                 return (0, Wv.f)(Hx, new RegExp(`${Nv(Ex.toLowerCase())}(?![\\w])`), (0, Wv.n)("\\w")).length > 0 || void 0 !== rx && void 0 !== LQ(xx, rx)
```

#### 1739. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17374` → after: `L17406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17406) · [Before (L17374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17374)

```diff
-                               for (const If of ff.matchAll(new RegExp(`\\b([A-Za-z][\\w-]*)\\s+${tf}(?![\\w]|[.,]\\d)`, "g")))
+                               for (const Hx of xx.matchAll(new RegExp(`\\b([A-Za-z][\\w-]*)\\s+${Ex}(?![\\w]|[.,]\\d)`, "g")))
```

#### 1740. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17390` → after: `L17422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17422) · [Before (L17390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17390)

```diff
-                                   return `don't reach ${tf}`;
+                                   return `don't reach ${Ex}`;
```

#### 1741. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17392` → after: `L17424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17424) · [Before (L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17392)

```diff
-                                   return `doesn't reach ${tf}`;
+                                   return `doesn't reach ${Ex}`;
```

#### 1742. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17394` → after: `L17426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17426) · [Before (L17394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17394)

```diff
-                                   return `didn't reach ${tf}`;
+                                   return `didn't reach ${Ex}`;
```

#### 1743. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17396` → after: `L17428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17428) · [Before (L17396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17396)

```diff
-                                   return `not reaching ${tf}`
+                                   return `not reaching ${Ex}`
```

#### 1744. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17419` → after: `L17451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17451) · [Before (L17419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17419)

```diff
-                                 if (void 0 !== tf && !/^(?:of|in|at|to|and|the|from|reach|reached|past)$/i.test(tf)) return `${tf} ${Lf}`
+                                 if (void 0 !== Ex && !/^(?:of|in|at|to|and|the|from|reach|reached|past)$/i.test(Ex)) return `${Ex} ${vx}`
```

#### 1745. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17441` → after: `L17473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17473) · [Before (L17441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17441)

```diff
-                               const Ef = ff.split("\n").map((ff => Pa.test(ff) ? (nf = !nf, ff) : nf || /^\s*#/.test(ff) ? ff : function(ff, tf, If, bf, ef) {
+                               const ox = xx.split("\n").map((xx => gf.test(xx) ? (Bx = !Bx, xx) : Bx || /^\s*#/.test(xx) ? xx : function(xx, Ex, Hx, Kx, rx) {
```

#### 1746. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17459` → after: `L17491-L17493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17491-L17493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17491-L17493) · [Before (L17459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17459)

```diff
-                                   const of = Fl(af[1], af[2]), Cf = IB(ff, df), wf = Gl(zf, tf, If);
+                                   const jx = OQ(fx[1], fx[2]),
+                                     Yx = NQ(xx, cx),
+                                     Sx = lQ(hx, Ex, Hx);
```

#### 1747. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17461` → after: `L17495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17495) · [Before (L17461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17461)

```diff
-                                   null === wf && Zl.test(Cf) ? Uf = fB(of) : void 0 !== wf && null !== wf && Wl(Cf, wf) ? Uf = Xf ? fB(of) : Hl(of, tB(Cf, wf)) : void 0 === wf && bf && Zl.test(Cf) && (Uf = fB(of)), null !== Uf && (ef.push({
+                                   null === Sx && yQ.test(Yx) ? dx = iQ(jx) : void 0 !== Sx && null !== Sx && JQ(Yx, Sx) ? dx = Zx ? iQ(jx) : WQ(jx, zQ(Yx, Sx)) : void 0 === Sx && Kx && yQ.test(Yx) && (dx = iQ(jx)), null !== dx && (rx.push({
```

#### 1748. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17469` → after: `L17503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17503) · [Before (L17469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17469)

```diff
-                                 markdown: 0 === Lf.length ? ff : Ef.join("\n"),
+                                 markdown: 0 === vx.length ? xx : ox.join("\n"),
```

#### 1749. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17539` → after: `L17573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17573) · [Before (L17539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17539)

```diff
-                                 Ef = [...tf.callbacks, ...null !== (bf = tf.functions) && void 0 !== bf ? bf : []].filter((ff => ff.name === nf)),
+                                 ox = [...Ex.callbacks, ...null !== (Kx = Ex.functions) && void 0 !== Kx ? Kx : []].filter((xx => xx.name === Bx)),
```

#### 1750. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17550` → after: `L17584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17584) · [Before (L17550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17550)

```diff
-                                 if (void 0 !== (null !== (tf = If[1]) && void 0 !== tf ? tf : If[2])) return !0
+                                 if (void 0 !== (null !== (Ex = Hx[1]) && void 0 !== Ex ? Ex : Hx[2])) return !0
```

#### 1751. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17566` → after: `L17600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17600) · [Before (L17566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17566)

```diff
-                                   af = [...(null === If ? Ef : Ef.filter((ff => ff.name.startsWith(`${If}.`)))).map((ff => {
+                                   fx = [...(null === Hx ? ox : ox.filter((xx => xx.name.startsWith(`${Hx}.`)))).map((xx => {
```

#### 1752. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17571` → after: `L17605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17605) · [Before (L17571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17571)

```diff
-                                   })), ...[...null !== (ef = bf.messages) && void 0 !== ef ? ef : [], ...null !== (Lf = bf.calls) && void 0 !== Lf ? Lf : []].flatMap((ff => {
+                                   })), ...[...null !== (rx = Kx.messages) && void 0 !== rx ? rx : [], ...null !== (vx = Kx.calls) && void 0 !== vx ? vx : []].flatMap((xx => {
```

#### 1753. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17577` → after: `L17611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17611) · [Before (L17577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17577)

```diff
-                                   df = new Map(af.map((ff => [`${ff.source}\n${ff.line}`, ff])));
+                                   cx = new Map(fx.map((xx => [`${xx.source}\n${xx.line}`, xx])));
```

#### 1754. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17587` → after: `L17621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17621) · [Before (L17587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17587)

```diff
-                               }(ff, Ef[1], null !== (af = null === (df = zB.exec(tf)) || void 0 === df ? void 0 : df[1]) && void 0 !== af ? af : null, If);
+                               }(xx, ox[1], null !== (fx = null === (cx = cn.exec(Ex)) || void 0 === cx ? void 0 : cx[1]) && void 0 !== fx ? fx : null, Hx);
```

#### 1755. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17593` → after: `L17627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17627) · [Before (L17593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17593)

```diff
-                               } = sf, uf = [...If.callbacks, ...null !== (bf = If.functions) && void 0 !== bf ? bf : []].find((ff => ff.name === Df)), Xf = function(ff, tf, If) {
+                               } = Tx, Px = [...Hx.callbacks, ...null !== (Kx = Hx.functions) && void 0 !== Kx ? Kx : []].find((xx => xx.name === px)), Zx = function(xx, Ex, Hx) {
```

#### 1756. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17596` → after: `L17630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17630) · [Before (L17596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17596)

```diff
-                                   Lf = null !== ef && (null !== (bf = ef[1]) && void 0 !== bf ? bf : ef[2]) === tf ? ef[3] : ff;
+                                   vx = null !== rx && (null !== (Kx = rx[1]) && void 0 !== Kx ? Kx : rx[2]) === Ex ? rx[3] : xx;
```

#### 1757. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17602` → after: `L17636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17636) · [Before (L17602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17602)

```diff
-                                         nf = null !== (tf = null !== (If = null !== (bf = null !== (ef = null === Lf || void 0 === Lf ? void 0 : Lf[1]) && void 0 !== ef ? ef : null === Lf || void 0 === Lf ? void 0 : Lf[2]) && void 0 !== bf ? bf : null === Lf || void 0 === Lf ? vo … [truncated]
+                                         Bx = null !== (Ex = null !== (Hx = null !== (Kx = null !== (rx = null === vx || void 0 === vx ? void 0 : vx[1]) && void 0 !== rx ? rx : null === vx || void 0 === vx ? void 0 : vx[2]) && void 0 !== Kx ? Kx : null === vx || void 0 === vx ? vo … [truncated]
```

#### 1758. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17604` → after: `L17638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17638) · [Before (L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17604)

```diff
-                                       return Ef.every((ff => /^[A-Za-z_$][\w$]*$/.test(ff))) ? Ef : null
+                                       return ox.every((xx => /^[A-Za-z_$][\w$]*$/.test(xx))) ? ox : null
```

#### 1759. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17611` → after: `L17645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17645) · [Before (L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17611)

```diff
-                               }(ff, Df, null === uf || void 0 === uf ? void 0 : uf.params), of = new Set([...zf.next, ...[...null !== (ef = If.messages) && void 0 !== ef ? ef : [], ...null !== (Lf = If.calls) && void 0 !== Lf ? Lf : []].flatMap((ff => {
+                               }(xx, px, null === Px || void 0 === Px ? void 0 : Px.params), jx = new Set([...hx.next, ...[...null !== (rx = Hx.messages) && void 0 !== rx ? rx : [], ...null !== (vx = Hx.calls) && void 0 !== vx ? vx : []].flatMap((xx => {
```

#### 1760. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17617` → after: `L17651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17651) · [Before (L17617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17617)

```diff
-                               }))].map(oB)), Cf = null === Xf ? null : Xf.filter((ff => ff.startsWith(" ") || /[{}]/.test(ff) || !of.has(oB(ff))));
+                               }))].map(hn)), Yx = null === Zx ? null : Zx.filter((xx => xx.startsWith(" ") || /[{}]/.test(xx) || !jx.has(hn(xx))));
```

#### 1761. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17623` → after: `L17657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17657) · [Before (L17623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17623)

```diff
-                                   return !!aB.has(ff) || [...tf.events, ...null !== (If = tf.messages) && void 0 !== If ? If : [], ...null !== (bf = tf.calls) && void 0 !== bf ? bf : []].some((tf => {
+                                   return !!Kn.has(xx) || [...Ex.events, ...null !== (Hx = Ex.messages) && void 0 !== Hx ? Hx : [], ...null !== (Kx = Ex.calls) && void 0 !== Kx ? Kx : []].some((Ex => {
```

#### 1762. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17644-L17645` → after: `L17678-L17679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17678-L17679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17678-L17679) · [Before (L17644-L17645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17644-L17645)

```diff
-                               const bf = new RegExp(`["'\`]${HL(tf)}["'\`](?!\\s*[!=]=)`, "i"),
-                                 ef = (0, gL.g)(ff, bf, (0, gL.j)(/(?:[!=]=\s*|\bcase\s+)$/i))[0];
+                               const Kx = new RegExp(`["'\`]${Nv(Ex)}["'\`](?!\\s*[!=]=)`, "i"),
+                                 rx = (0, Wv.f)(xx, Kx, (0, Wv.j)(/(?:[!=]=\s*|\bcase\s+)$/i))[0];
```

#### 1763. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17647-L17649` → after: `L17681-L17683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17681-L17683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17681-L17683) · [Before (L17647-L17649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17647-L17649)

```diff
-                               const Lf = `${ff.slice(0,ef.index)}${ff.slice(ef.index+ef[0].length)}`,
-                                 nf = new RegExp(`${HL(If)}(?![\\w$])`, "g");
-                               return TB.test((0, gL.w)(Lf, nf, gL.n, (() => " ")))
+                               const vx = `${xx.slice(0,rx.index)}${xx.slice(rx.index+rx[0].length)}`,
+                                 Bx = new RegExp(`${Nv(Hx)}(?![\\w$])`, "g");
+                               return dn.test((0, Wv.v)(vx, Bx, Wv.p, (() => " ")))
```

#### 1764. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17654` → after: `L17688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17688) · [Before (L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17654)

```diff
-                               const If = `${HL(tf)}(?![\\w$])`,
+                               const Hx = `${Nv(Ex)}(?![\\w$])`,
```

#### 1765. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17656-L17659` → after: `L17690-L17693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17690-L17693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17690-L17693) · [Before (L17656-L17659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17656-L17659)

```diff
-                                 ef = new RegExp(`(?:(?:^|[^\\w$.])(?:y|posY|playerY)\\b|\\.y\\b)\\s*<=?\\s*${If}`),
-                                 Lf = new RegExp(`\\[\\s*1\\s*\\]\\s*<=?\\s*${If}`),
-                                 nf = new RegExp(`(?:^|[^\\w$.])${If}\\s*>=?\\s*(?:(?:[\\w$.]*\\.)?(?!(?:args|argv|arguments|parts|words)\\[)[\\w$]*\\[\\s*1\\s*\\]|[\\w$.]*\\.y\\b|(?:y|posY|playerY)\\b)`);
-                               return ef.test(bf) || nf.test(bf) || (0, gL.g)(bf, Lf, (0, gL.j)(KB)).length > 0
+                                 rx = new RegExp(`(?:(?:^|[^\\w$.])(?:y|posY|playerY)\\b|\\.y\\b)\\s*<=?\\s*${Hx}`),
+                                 vx = new RegExp(`\\[\\s*1\\s*\\]\\s*<=?\\s*${Hx}`),
+                                 Bx = new RegExp(`(?:^|[^\\w$.])${Hx}\\s*>=?\\s*(?:(?:[\\w$.]*\\.)?(?!(?:args|argv|arguments|parts|words)\\[)[\\w$]*\\[\\s*1\\s*\\]|[\\w$.]*\\.y\\b|(?:y|posY|playerY)\\b)`);
+                               return rx.test(Kx) || Bx.test(Kx) || (0, Wv.f)(Kx, vx, (0, Wv.j)(an)).length > 0
```

#### 1766. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17676` → after: `L17710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17710) · [Before (L17676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17676)

```diff
-                                 nf.set(sf.name, (null !== (Ef = nf.get(sf.name)) && void 0 !== Ef ? Ef : new Set).add(sf.value));
+                                 Bx.set(Tx.name, (null !== (ox = Bx.get(Tx.name)) && void 0 !== ox ? ox : new Set).add(Tx.value));
```

#### 1767. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17696` → after: `L17730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17730) · [Before (L17696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17696)

```diff
-                                 }, ` is ${tf.value}) `],
+                                 }, ` is ${Ex.value}) `],
```

#### 1768. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17698` → after: `L17732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17732) · [Before (L17698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17698)

```diff
-                                 nf = null === Lf ? [`${bf.trimEnd()} (your `] : [`${bf.slice(0,Lf.index)}; your `];
+                                 Bx = null === vx ? [`${Kx.trimEnd()} (your `] : [`${Kx.slice(0,vx.index)}; your `];
```

#### 1769. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17710-L17711` → after: `L17744-L17745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17744-L17745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17744-L17745) · [Before (L17710-L17711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17710-L17711)

```diff
-                                 bf = "" === ff.category ? "" : ` in ${ff.category}`;
-                               return `Last week, ${tf} of every 100 \`${ff.death}\` events${bf} happened at ${EJ(If)} (height y ${If.y})`
+                                 Kx = "" === xx.category ? "" : ` in ${xx.category}`;
+                               return `Last week, ${Ex} of every 100 \`${xx.death}\` events${Kx} happened at ${Hu(Hx)} (height y ${Hx.y})`
```

#### 1770. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17730` → after: `L17764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17764) · [Before (L17730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17730)

```diff
-                               for (const Lf of null !== (ef = tf.calls) && void 0 !== ef ? ef : []) {
+                               for (const vx of null !== (rx = Ex.calls) && void 0 !== rx ? rx : []) {
```

#### 1771. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17761` → after: `L17795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17795) · [Before (L17761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17761)

```diff
-                                 } = ff, bf = "values" === If.kind ? If.values[0].name : "spot" === If.kind ? If.value : "", ef = zn(`${ff.name} ${bf}`).split(" "), Lf = zn(ff.eventType).split(" ");
+                                 } = xx, Kx = "values" === Hx.kind ? Hx.values[0].name : "spot" === Hx.kind ? Hx.value : "", rx = pB(`${xx.name} ${Kx}`).split(" "), vx = pB(xx.eventType).split(" ");
```

#### 1772. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17788-L17789` → after: `L17822-L17823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17822-L17823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17822-L17823) · [Before (L17788-L17789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17788-L17789)

```diff
-                                   if ("count" === If.kind) return [`${an(If.players)} ${tf("players did it so far")} `, bf];
-                                   if ("values" === If.kind) return [`${(If.isFirstAndLast?If.values:If.values.slice(0,MB)).map((ff=>{let{name:If,players:bf}=ff;return`
+                                   if ("count" === Hx.kind) return [`${BB(Hx.players)} ${Ex("players did it so far")} `, Kx];
+                                   if ("values" === Hx.kind) return [`${(Hx.isFirstAndLast?Hx.values:Hx.values.slice(0,en)).map((xx=>{let{name:Hx,players:Kx}=xx;return`
```

#### 1773. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17798` → after: `L17832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17832) · [Before (L17798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17798)

```diff
-                                     `})).join(If.isFirstAndLast?" \u2026 ":", ")} (${tf("so far")}) `, bf
+                                     `})).join(Hx.isFirstAndLast?" \u2026 ":", ")} (${Ex("so far")}) `, Kx
```

#### 1774. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17803` → after: `L17837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17837) · [Before (L17803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17803)

```diff
-                                   label: [`${If("Your")} `, {
+                                   label: [`${Hx("Your")} `, {
```

#### 1775. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17808` → after: `L17842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17842) · [Before (L17808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17808)

```diff
-                                   label: [`${If("Your")} ${zn(bf.eventType)} ${If("leaderboard")} (`, {
+                                   label: [`${Hx("Your")} ${pB(Kx.eventType)} ${Hx("leaderboard")} (`, {
```

#### 1776. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17818` → after: `L17852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17852) · [Before (L17818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17818)

```diff
-                                 label: [`${If("Your")} `, {
+                                 label: [`${Hx("Your")} `, {
```

#### 1777. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17820` → after: `L17854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17854) · [Before (L17820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17820)

```diff
-                                 }, ` ${If("event")}`],
+                                 }, ` ${Hx("event")}`],
```

#### 1778. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17823` → after: `L17857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17857) · [Before (L17823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17823)

```diff
-                               const nf = [`${If("Your")} ${zn(bf.eventType)} ${If("leaderboard")}`];
+                               const Bx = [`${Hx("Your")} ${pB(Kx.eventType)} ${Hx("leaderboard")}`];
```

#### 1779. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17829` → after: `L17863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/115.js#L17863) · [Before (L17829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/115.js#L17829)

```diff
-                                   parts: [`${If("it counts your")} `, {
+                                   parts: [`${Hx("it counts your")} `, {
```
