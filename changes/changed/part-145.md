# Changed — Bundle Modifications Report (Part 145 / 167)

- **Updated at**: `2026-12-10T19:50 JST`
- **Part**: `145 / 167` (**421** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 144](part-144.md) · [Part 146 →](part-146.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/playGameSources.js` (8wx45.6e265ffb → hvkwon.28d2233f · continued)

- **File**: `bundles/bloxd.io/chunks/js/playGameSources.js` (401 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c)

#### 7. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L57-L58` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L57-L58) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L57-L58)

```diff
-         kt = [`The chunk from ${tt.join(" ")} to ${Gt.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-       null !== Rt && kt.push(`The player's feet are at ${Rt.map(Math.floor).join(" ")}, ${et?"in this chunk":"outside this chunk"}.`);
+         fN = [`The chunk from ${NN.join(" ")} to ${HN.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+       null !== ON && fN.push(`The player's feet are at ${ON.map(Math.floor).join(" ")}, ${FN?"in this chunk":"outside this chunk"}.`);
```

#### 8. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L63)

```diff
-         (null === At || void 0 === At ? void 0 : At.boxes) === Rt ? At.to = Lt : mt.push({
+         (null === VN || void 0 === VN ? void 0 : VN.boxes) === ON ? VN.to = tN : rN.push({
```

#### 9. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L73)

```diff
-         const tt = `y${bt(Lt.from,Lt.to)}: ${Lt.boxes}`;
+         const NN = `y${uN(tN.from,tN.to)}: ${tN.boxes}`;
```

#### 10. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L75)

```diff
-           kt.push(`Cut short: the layers from y${Lt.from} up aren't shown, as there are too many blocks.`);
+           fN.push(`Cut short: the layers from y${tN.from} up aren't shown, as there are too many blocks.`);
```

#### 11. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L83)

```diff
-   11419: (tt, pt, ht) => {
+   11605: (NN, nN, eN) => {
```

#### 12. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L85)

```diff
-       b: () => Rt
+       e: () => ON
```

#### 13. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L87)

```diff
-     var Lt = ht(22);
+     var tN = eN(21);
```

#### 14. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L90)

```diff
-       return !Lt.b.get("isTouchScreen") && null !== document.pointerLockElement
+       return !tN.d.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 15. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L93)

```diff
-   41072: (tt, pt, ht) => {
+   41105: (NN, nN, eN) => {
```

#### 16. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L97` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L96-L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L97)

```diff
-       h: () => Rt
+       g: () => VN,
+       j: () => ON
```

#### 17. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L115)

```diff
-   43409: (tt, pt, ht) => {
+   43423: (NN, nN, eN) => {
```

#### 18. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L118) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L118)

```diff
-       c: () => bt
+       e: () => uN
```

#### 19. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L120)

```diff
-     var Lt = ht(26);
+     var tN = eN(27);
```

#### 20. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L128)

```diff
-       Rt !== tt && (Rt = tt, Lt.m.bm("replayViewer|videoExportChanged"))
+       ON !== NN && (ON = NN, tN.k.dr("replayViewer|videoExportChanged"))
```

#### 21. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L131)

```diff
-   40530: (tt, pt, ht) => {
+   40561: (NN, nN, eN) => {
```

#### 22. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L133-L134) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L133-L134)

```diff
-       b: () => At,
-       e: () => bt,
+       c: () => VN,
+       g: () => uN,
```

#### 23. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L155)

```diff
-   43366: (tt, pt, ht) => {
+   43372: (NN, nN, eN) => {
```

#### 24. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L159-L160` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L159-L160) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L159-L160)

```diff
-     var Lt = ht(26),
-       Rt = ht(2419);
+     var tN = eN(27),
+       ON = eN(2468);
```

#### 25. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L167-L168` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L167-L168) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L167-L168)

```diff
-       const Lt = Rt.d.get("_tasks");
-       null !== Lt && void 0 !== Lt && Lt[pt] && Rt.d.apply({
+       const tN = ON.e.get("_tasks");
+       null !== tN && void 0 !== tN && tN[nN] && ON.e.apply({
```

#### 26. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L178)

```diff
-     Lt.m.subscribe("clientTaskProgress", (tt => {
+     tN.k.subscribe("clientTaskProgress", (NN => {
```

#### 27. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L182)

```diff
-   11334: (tt, pt, ht) => {
+   11511: (NN, nN, eN) => {
```

#### 28. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L185-L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L187) · [Before (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L185-L187)

```diff
-       f: () => At,
-       j: () => bt,
-       n: () => Gt
+       h: () => HN
```

#### 29. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L189) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L189)

```diff
-     var Lt = ht(2419);
+     var tN = eN(2468);
```

#### 30. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L193)

```diff
-       return null !== (tt = null === (pt = Lt.d.get("_spectatorHud")) || void 0 === pt ? void 0 : pt.watchingId) && void 0 !== tt ? tt : null
+       return null !== (NN = null === (nN = tN.e.get("_spectatorHud")) || void 0 === nN ? void 0 : nN.watchingId) && void 0 !== NN ? NN : null
```

#### 31. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L209)

```diff
-       return null === ht ? pt(tt) : `${tt}` === `${ht}`
+       return null === eN ? nN(NN) : `${NN}` === `${eN}`
```

#### 32. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L214) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L214)

```diff
-       return Lt.d.subscribe("_spectatorHud", (() => {
+       return tN.e.subscribe("_spectatorHud", (() => {
```

#### 33. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L220)

```diff
-   44189: (tt, pt, ht) => {
+   44163: (NN, nN, eN) => {
```

#### 34. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L224` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L225-L226) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L224)

```diff
-       i: () => mt,
+       j: () => LN,
+       l: () => BN,
```

#### 35. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L227-L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L230) · [Before (L227-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L227-L230)

```diff
-       p: () => kt,
-       q: () => Gt,
-       r: () => Tt,
-       t: () => qt
+       p: () => RN
```

#### 36. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L232-L233` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L232-L233) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L232-L233)

```diff
-     var Lt = ht(3953),
-       Rt = ht(2419);
+     var tN = eN(4016),
+       ON = eN(2468);
```

#### 37. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L236) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L236)

```diff
-       return (0, Lt.g)(Rt.d.get("_spectatorHud"), tt, Rt.d.get(tt))
+       return (0, tN.h)(ON.e.get("_spectatorHud"), NN, ON.e.get(NN))
```

#### 38. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L238-L240` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L238-L240) · [Before (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L238-L240)

```diff
-     var bt = ht(26),
-       Ut = ht(2429);
-     const Gt = (0, Ut.i)((function() {
+     var uN = eN(27),
+       KN = eN(2482);
+     const HN = (0, KN.j)((function() {
```

#### 39. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L243-L246` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L243-L246) · [Before (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L243-L246)

```diff
-           health: null !== (tt = At("_health")) && void 0 !== tt ? tt : null,
-           maxHealth: null !== (pt = At("_totalMaxHealth")) && void 0 !== pt ? pt : null,
-           shield: null !== (ht = At("_shield")) && void 0 !== ht ? ht : null,
-           maxShield: null !== (Lt = At("maxShield")) && void 0 !== Lt ? Lt : null
+           health: null !== (NN = VN("_health")) && void 0 !== NN ? NN : null,
+           maxHealth: null !== (nN = VN("_totalMaxHealth")) && void 0 !== nN ? nN : null,
+           shield: null !== (eN = VN("_shield")) && void 0 !== eN ? eN : null,
+           maxShield: null !== (tN = VN("maxShield")) && void 0 !== tN ? tN : null
```

#### 40. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L266)

```diff
-     const mt = (0, Ut.i)((function() {
+     const rN = (0, KN.j)((function() {
```

#### 41. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L268)

```diff
-       return null !== (tt = At("_aura")) && void 0 !== tt ? tt : null
+       return null !== (NN = VN("_aura")) && void 0 !== NN ? NN : null
```

#### 42. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L273)

```diff
-         watch: pt => (0, bt.o)("shotPlayer", (ht => {
+         watch: nN => (0, uN.l)("shotPlayer", (eN => {
```

#### 43. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L278)

```diff
-             LO: bt
+             fL: uN
```

#### 44. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L283)

```diff
-             LO: bt
+             fL: uN
```

#### 45. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L299-L300` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L299-L300) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L299-L300)

```diff
-           serverChatMsgId: null !== ht && void 0 !== ht ? ht : null,
-           worldCodeLineId: null !== Lt && void 0 !== Lt ? Lt : null,
+           serverChatMsgId: null !== eN && void 0 !== eN ? eN : null,
+           worldCodeLineId: null !== tN && void 0 !== tN ? tN : null,
```

#### 46. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L321)

```diff
-         translationKey: `touchKeys:${tt}`
+         translationKey: `touchKeys:${NN}`
```

#### 47. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L342)

```diff
-   39932: (tt, pt, ht) => {
+   39918: (NN, nN, eN) => {
```

#### 48. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L345)

```diff
-       d: () => bt
+       e: () => uN
```

#### 49. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L347) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L347)

```diff
-     var Lt = ht(5683);
+     var tN = eN(5759);
```

#### 50. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L352)

```diff
-       return At ??= ht.e(276).then((() => ht(39743))).then((tt => {
+       return VN ??= eN.e(276).then((() => eN(39711))).then((NN => {
```

#### 51. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L360)

```diff
-             At = (0, Lt.p)(pt);
+             VN = (0, tN.A)(nN);
```

#### 52. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L364)

```diff
-             for (const Ut of ht.split(Lt.m)) Rt.add(Ut);
+             for (const KN of eN.split(tN.w)) ON.add(KN);
```

#### 53. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L366)

```diff
-         }(pt.split(Lt.m), ht, At)
+         }(nN.split(tN.w), eN, VN)
```

#### 54. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L377)

```diff
-   44207: (tt, pt, ht) => {
+   44186: (NN, nN, eN) => {
```

#### 55. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L381` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L380-L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L381)

```diff
-       f: () => Rt
+       h: () => VN,
+       i: () => ON
```

#### 56. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L415` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L415) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L415)

```diff
-   37243: (tt, pt, ht) => {
+   37253: (NN, nN, eN) => {
```

#### 57. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L417` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L417-L418) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L417)

```diff
-       e: () => rt,
+       b: () => BN,
+       c: () => LN,
```

#### 58. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L421-L423` → after: `L421-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L421-L423) · [Before (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L421-L423)

```diff
-       o: () => Gt,
-       s: () => et,
-       v: () => Ut
+       n: () => HN,
+       r: () => FN,
+       u: () => KN
```

#### 59. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L425-L426` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L425-L426) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L425-L426)

```diff
-     var Lt = ht(2792),
-       Rt = ht(26);
+     var tN = eN(2892),
+       ON = eN(27);
```

#### 60. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L441)

```diff
-       return (0, Lt.m)("frame")
+       return (0, tN.n)("frame")
```

#### 61. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L481)

```diff
-     Rt.m.subscribe("gameJoined", (() => {
+     ON.k.subscribe("gameJoined", (() => {
```

#### 62. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L488)

```diff
-   40380: (tt, pt, ht) => {
+   40406: (NN, nN, eN) => {
```

#### 63. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L492-L494` → after: `L491-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L491-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L491-L494) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L492-L494)

```diff
-       e: () => Yt,
-       f: () => It,
-       i: () => Bt
+       g: () => cN,
+       h: () => JN,
+       i: () => YN,
+       j: () => iN
```

#### 64. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L496-L498` → after: `L496-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L496-L498) · [Before (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L496-L498)

```diff
-     var Lt = ht(914),
-       Rt = ht(97);
-     const At = new(ht(39773).d)(new URL(ht.p + ht.u(3), ht.b), {
+     var tN = eN(935),
+       ON = eN(125);
+     const VN = new(eN(39745).c)(new URL(eN.p + eN.u(3), eN.b), {
```

#### 65. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L502-L504` → after: `L502-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L502-L504) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L502-L504)

```diff
-     var bt = ht(1166),
-       Ut = ht(2703),
-       Gt = ht(37243);
+     var uN = eN(1211),
+       KN = eN(2774),
+       HN = eN(37253);
```

#### 66. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L523)

```diff
-           ht(new Error(`A block icon's texture did not load: ${tt.slice(0,100)}`))
+           eN(new Error(`A block icon's texture did not load: ${NN.slice(0,100)}`))
```

#### 67. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L531)

```diff
-       rt || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${tt}`), rt = !0, null === (pt = mt) || void 0 === pt || pt.terminate(), mt = null, Tt = null, qt.clear(), ot.clear();
+       BN || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${NN}`), BN = !0, null === (nN = rN) || void 0 === nN || nN.terminate(), rN = null, dN = null, RN.clear(), XN.clear();
```

#### 68. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L541` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L541) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L541)

```diff
-       return (0, Gt.h)(), Ot ??= async function() {
+       return (0, HN.g)(), LN ??= async function() {
```

#### 69. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L549)

```diff
-           return void Qt(`did not start (${String(Ut)})`)
+           return void gN(`did not start (${String(KN)})`)
```

#### 70. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L560)

```diff
-           else if ("failed" === ht.type) Qt(`failed a draw (${ht.message})`);
+           else if ("failed" === eN.type) gN(`failed a draw (${eN.message})`);
```

#### 71. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L564)

```diff
-             tt && ((0, Gt.s)(), tt(ht.url), Kt.delete(ht.id)), null === (Lt = it) || void 0 === Lt || Lt()
+             NN && ((0, HN.r)(), NN(eN.url), TN.delete(eN.id)), null === (tN = hN) || void 0 === tN || tN()
```

#### 72. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L567) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L567)

```diff
-           pt.preventDefault(), Qt(`stopped (${pt.message||"its script did not load or run"})`), tt()
+           nN.preventDefault(), gN(`stopped (${nN.message||"its script did not load or run"})`), NN()
```

#### 73. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L569-L570` → after: `L569-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L569-L570) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L569-L570)

```diff
-         const ht = `did not start in ${kt/1e3} s`;
-         await (0, bt.l)(pt, kt, ht).catch((() => {
+         const eN = `did not start in ${fN/1e3} s`;
+         await (0, uN.k)(nN, fN, eN).catch((() => {
```

#### 74. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L581-L582` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L581-L582) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L581-L582)

```diff
-         pt = `did not answer in ${et/1e3} s`;
-       (0, bt.l)(tt, et, pt).then((() => {
+         nN = `did not answer in ${FN/1e3} s`;
+       (0, uN.k)(NN, FN, nN).then((() => {
```

#### 75. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L605)

```diff
-           Qt(`could not take an image (${String(Rt)})`)
+           gN(`could not take an image (${String(ON)})`)
```

#### 76. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L667) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L667)

```diff
-   44183: (tt, pt, ht) => {
+   44160: (NN, nN, eN) => {
```

#### 77. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L669` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L669) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L669)

```diff
-       d: () => Rt
+       e: () => ON
```

#### 78. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L671` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L671) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L671)

```diff
-     var Lt = ht(2345);
+     var tN = eN(2378);
```

#### 79. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L674) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L674)

```diff
-       return (0, Lt.g)(tt, pt) < ht
+       return (0, tN.j)(NN, nN) < eN
```

#### 80. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L677` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L677) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L677)

```diff
-   42600: (tt, pt, ht) => {
+   42589: (NN, nN, eN) => {
```

#### 81. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L703` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L703) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L703)

```diff
-   11327: (tt, pt, ht) => {
+   11509: (NN, nN, eN) => {
```

#### 82. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L705)

```diff
-       d: () => Rt
+       c: () => ON
```

#### 83. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L707)

```diff
-     var Lt = ht(1466);
+     var tN = eN(1490);
```

#### 84. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L712)

```diff
-         const ht = (0, Lt.d)();
+         const eN = (0, tN.c)();
```

#### 85. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L722) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L722)

```diff
-   40510: (tt, pt, ht) => {
+   40539: (NN, nN, eN) => {
```

#### 86. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L724-L725` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L724-L725) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L724-L725)

```diff
-       b: () => Tt,
-       f: () => kt,
+       e: () => dN,
+       i: () => fN,
```

#### 87. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L727)

```diff
-       m: () => mt
+       l: () => rN
```

#### 88. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L729-L732` → after: `L729-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L729-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L729-L732) · [Before (L729-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L729-L732)

```diff
-     var Lt = ht(432),
-       Rt = ht(1033),
-       At = ht(1040),
-       bt = ht(39);
+     var tN = eN(448),
+       ON = eN(1071),
+       VN = eN(1085),
+       uN = eN(40);
```

#### 89. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L742-L743` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L742-L743) · [Before (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L742-L743)

```diff
-       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
-       (0, At.l)(tt, Ut)
+       let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i;
+       (0, VN.k)(NN, KN)
```

#### 90. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L747)

```diff
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).setItem(et, !0)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).setItem(FN, !0)
```

#### 91. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L751)

```diff
-       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
+       let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i;
```

#### 92. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L756) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L756)

```diff
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt.h;
+       let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uN.i;
```

#### 93. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L763)

```diff
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).getItem(et)
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).getItem(FN)
```

#### 94. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L767-L770` → after: `L767-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L767-L770) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L767-L770)

```diff
-           const Rt = (0, Lt.gc)(tt),
-             At = (0, Lt.gc)(pt),
-             bt = (0, Lt._b)(tt),
-             Ut = (0, Lt._b)(pt);
+           const ON = (0, tN.sc)(NN),
+             VN = (0, tN.sc)(nN),
+             uN = (0, tN.mc)(NN),
+             KN = (0, tN.mc)(nN);
```

#### 95. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L772` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L772) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L772)

```diff
-         }(kt, tt, mt) ? ht : (0, Rt.c)(), (0, At.p)(pt, Ut, Tt), pt.setItem(Gt, tt),
+         }(fN, NN, rN) ? eN : (0, ON.g)(), (0, VN.n)(nN, KN, dN), nN.setItem(HN, NN),
```

#### 96. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L774)

```diff
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).removeItem(et)
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).removeItem(FN)
```

#### 97. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L778)

```diff
-   43356: (tt, pt, ht) => {
+   43361: (NN, nN, eN) => {
```

#### 98. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L780) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L780)

```diff
-       b: () => kt
+       c: () => fN
```

#### 99. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L782-L788` → after: `L782-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L782-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L782-L788) · [Before (L782-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L782-L788)

```diff
-     var Lt = ht(417),
-       Rt = ht(118),
-       At = ht(22),
-       bt = ht(1605),
-       Ut = ht(1613),
-       Gt = ht(1847),
-       et = ht(40510);
+     var tN = eN(423),
+       ON = eN(138),
+       VN = eN(21),
+       uN = eN(1635),
+       KN = eN(1650),
+       HN = eN(1875),
+       FN = eN(40539);
```

#### 100. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L792-L793` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L792-L793) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L792-L793)

```diff
-         ct: pt,
-         zt: ht
+         QN: nN,
+         lN: eN
```

#### 101. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L795-L797` → after: `L795-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L795-L797) · [Before (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L795-L797)

```diff
-       const kt = null !== pt && void 0 !== pt ? pt : (0, Ut.d)().gameNameWithVariation;
-       (0, Lt.G)(kt) && ((0, et.m)(), (0, bt.U)((() => {
-         console.log("Received matchmaking order from game server to game", pt), (0, At.k)("inGameReplay"), (0, Gt.navigatePreserveSearch)((0, Rt.e)(kt, null !== ht && void 0 !== ht ? ht : void 0))
+       const fN = null !== nN && void 0 !== nN ? nN : (0, KN.b)().gameNameWithVariation;
+       (0, tN.D)(fN) && ((0, FN.l)(), (0, uN.eb)((() => {
+         console.log("Received matchmaking order from game server to game", nN), (0, VN.o)("inGameReplay"), (0, HN.navigatePreserveSearch)((0, ON.d)(fN, null !== eN && void 0 !== eN ? eN : void 0))
```

#### 102. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L801) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L801)

```diff
-   43550: (tt, pt, ht) => {
+   43545: (NN, nN, eN) => {
```

#### 103. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L805-L806` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L805-L806) · [Before (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L805-L806)

```diff
-     var Lt = ht(26),
-       Rt = ht(2363);
+     var tN = eN(27),
+       ON = eN(2400);
```

#### 104. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L810-L812` → after: `L810-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L810-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L810-L812) · [Before (L810-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L810-L812)

```diff
-       const At = (0, Rt.n)(null !== (pt = null === (ht = Rt.v.toggleFreeCam) || void 0 === ht ? void 0 : ht[0]) && void 0 !== pt ? pt : null);
-       Lt.m.bm("showBottomMessage", {
-         message: `Free Camera ${tt?"Enabled":"Disabled"}${At?` - Press ${At} to toggle`:""}`,
+       const VN = (0, ON.l)(null !== (nN = null === (eN = ON.s.toggleFreeCam) || void 0 === eN ? void 0 : eN[0]) && void 0 !== nN ? nN : null);
+       tN.k.dr("showBottomMessage", {
+         message: `Free Camera ${NN?"Enabled":"Disabled"}${VN?` - Press ${VN} to toggle`:""}`,
```

#### 105. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L818) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L818)

```diff
-   43353: (tt, pt, ht) => {
+   43354: (NN, nN, eN) => {
```

#### 106. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L823` → after: `L821-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L821-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L821-L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L823)

```diff
-       f: () => mt
+       h: () => HN,
+       i: () => FN,
+       l: () => rN
```

#### 107. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L825-L828` → after: `L825-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L825-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L825-L828) · [Before (L825-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L825-L828)

```diff
-     var Lt = ht(2391),
-       Rt = ht(26),
-       At = ht(1631),
-       bt = ht(1472);
+     var tN = eN(2428),
+       ON = eN(27),
+       VN = eN(1666),
+       uN = eN(1492);
```

#### 108. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L832` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L832) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L832)

```diff
-       Rt.m.bm("newUiRequest", {
+       ON.k.dr("newUiRequest", {
```

#### 109. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L839) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L839)

```diff
-       Rt.m.bm("removeUiRequest", tt, !0);
+       ON.k.dr("removeUiRequest", NN, !0);
```

#### 110. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L845) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L845)

```diff
-       Rt.m.bm("clearUiRequests");
+       ON.k.dr("clearUiRequests");
```

#### 111. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L869) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L869)

```diff
-   44212: (tt, pt, ht) => {
+   44191: (NN, nN, eN) => {
```

#### 112. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L871-L872` → after: `L871-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L871-L872) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L871-L872)

```diff
-       c: () => mt,
-       d: () => Tt
+       d: () => rN,
+       g: () => dN
```

#### 113. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L874-L875` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L874-L875) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L874-L875)

```diff
-     var Lt = ht(864),
-       Rt = ht(44221);
+     var tN = eN(888),
+       ON = eN(44195);
```

#### 114. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L883) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L883)

```diff
-       return null === tt.amount || 1 === tt.amount ? tt.name : `${tt.amount} ${tt.name}`
+       return null === NN.amount || 1 === NN.amount ? NN.name : `${NN.amount} ${NN.name}`
```

#### 115. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L885-L887` → after: `L885-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L885-L887) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L885-L887)

```diff
-     var Gt = ht(44228),
-       et = ht(2419),
-       kt = ht(1613);
+     var HN = eN(44199),
+       FN = eN(2468),
+       fN = eN(1650);
```

#### 116. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L893-L894` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L893-L894) · [Before (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L893-L894)

```diff
-       const At = Lt.e.Bm,
-         bt = (0, Rt.j)(null !== pt && void 0 !== pt ? pt : ht, At),
+       const VN = tN.d.Gr,
+         uN = (0, ON.l)(null !== nN && void 0 !== nN ? nN : eN, VN),
```

#### 117. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L899` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L899) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L899)

```diff
-       }), ht) : `The chunk from ${bt.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${ht.map(Math.floor).join(" ")}.`
+       }), eN) : `The chunk from ${uN.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${eN.map(Math.floor).join(" ")}.`
```

#### 118. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L913-L915` → after: `L913-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L913-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L913-L915) · [Before (L913-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L913-L915)

```diff
-         null !== tt.game && pt.push(`Game: ${tt.game}.`);
-         const ht = null === tt.health ? "" : `, health ${Math.round(tt.health)}${null===tt.maxHealth?"":` of ${Math.round(tt.maxHealth)}`}`;
-         pt.push(`The player (the creator) stands at ${bt(tt.position)}${ht}, ${tt.creative?"in":"not in"} creative mode.`);
+         null !== NN.game && nN.push(`Game: ${NN.game}.`);
+         const eN = null === NN.health ? "" : `, health ${Math.round(NN.health)}${null===NN.maxHealth?"":` of ${Math.round(NN.maxHealth)}`}`;
+         nN.push(`The player (the creator) stands at ${uN(NN.position)}${eN}, ${NN.creative?"in":"not in"} creative mode.`);
```

#### 119. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L917-L919` → after: `L917-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L917-L919) · [Before (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L917-L919)

```diff
-         pt.push(Lt ? `Holding (slot ${tt.heldSlot}): ${Ut(Lt)}.` : `Holding nothing (slot ${tt.heldSlot} is empty).`);
-         const Rt = tt.slots.flatMap(((tt, pt) => tt ? [`slot ${pt}: ${Ut(tt)}`] : []));
-         pt.push(Rt.length > 0 ? `Inventory: ${Rt.join(", ")}.` : "Inventory: empty.");
+         nN.push(tN ? `Holding (slot ${NN.heldSlot}): ${KN(tN)}.` : `Holding nothing (slot ${NN.heldSlot} is empty).`);
+         const ON = NN.slots.flatMap(((NN, nN) => NN ? [`slot ${nN}: ${KN(NN)}`] : []));
+         nN.push(ON.length > 0 ? `Inventory: ${ON.join(", ")}.` : "Inventory: empty.");
```

#### 120. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L926) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L926)

```diff
-             const ht = "player" === tt.kind ? `player "${tt.name||"?"}"` : tt.name && tt.name !== tt.kind ? `${tt.kind} "${tt.name}"` : tt.kind,
+             const eN = "player" === NN.kind ? `player "${NN.name||"?"}"` : NN.name && NN.name !== NN.kind ? `${NN.kind} "${NN.name}"` : NN.kind,
```

#### 121. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L928) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L928)

```diff
-             pt.push(`- ${ht} at ${bt(tt.position)}, ${Lt} block${1===Lt?"":"s"} away`)
+             nN.push(`- ${eN} at ${uN(NN.position)}, ${tN} block${1===tN?"":"s"} away`)
```

#### 122. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L930` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L930) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L930)

```diff
-           et.length > At && pt.push(`- and ${et.length-At} more further away`)
+           FN.length > VN && nN.push(`- and ${FN.length-VN} more further away`)
```

#### 123. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L932` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L932) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L932)

```diff
-         return tt.droppedItems > 0 && pt.push(`${tt.droppedItems} dropped item${1===tt.droppedItems?" is":"s are"} on the ground nearby.`), pt.join("\n")
+         return NN.droppedItems > 0 && nN.push(`${NN.droppedItems} dropped item${1===NN.droppedItems?" is":"s are"} on the ground nearby.`), nN.join("\n")
```

#### 124. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L934) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L934)

```diff
-         game: null !== (pt = (0, kt.d)().gameNameWithVariation) && void 0 !== pt ? pt : null,
+         game: null !== (nN = (0, fN.b)().gameNameWithVariation) && void 0 !== nN ? nN : null,
```

#### 125. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L936-L938` → after: `L936-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L936-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L936-L938) · [Before (L936-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L936-L938)

```diff
-         health: null !== (ht = et.d.get("_health")) && void 0 !== ht ? ht : null,
-         maxHealth: null !== (Lt = et.d.get("_totalMaxHealth")) && void 0 !== Lt ? Lt : null,
-         creative: !0 === et.d.get("creative"),
+         health: null !== (eN = FN.e.get("_health")) && void 0 !== eN ? eN : null,
+         maxHealth: null !== (tN = FN.e.get("_totalMaxHealth")) && void 0 !== tN ? tN : null,
+         creative: !0 === FN.e.get("creative"),
```

#### 126. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L946)

```diff
-   45658: (tt, pt, ht) => {
+   45579: (NN, nN, eN) => {
```

#### 127. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L951-L965` → after: `L951-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L951-L965) · [Before (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L951-L965)

```diff
-     var Lt = ht(2391),
-       Rt = ht(44344),
-       At = ht(7131),
-       bt = ht(40094),
-       Ut = ht(45651),
-       Gt = ht(44189),
-       et = ht(26),
-       kt = ht(7145),
-       mt = ht(7139),
-       Tt = ht(45455),
-       Ot = ht(45470),
-       rt = ht(45667),
-       ft = ht(45463);
-     (0, ft.m)(kt.wc.Chat, (tt => {
-       if (tt.payloadKind !== mt.nc.Msgpack) return;
+     var tN = eN(2428),
+       ON = eN(44303),
+       VN = eN(7204),
+       uN = eN(40084),
+       KN = eN(45559),
+       HN = eN(44163),
+       FN = eN(27),
+       fN = eN(7217),
+       rN = eN(7215),
+       dN = eN(45371),
+       LN = eN(45390),
+       BN = eN(45584),
+       jN = eN(45381);
+     (0, jN.l)(fN.uc.Chat, (NN => {
+       if (NN.payloadKind !== rN.kc.Msgpack) return;
```

#### 128. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L976-L977` → after: `L976-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L976-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L976-L977) · [Before (L976-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L976-L977)

```diff
-           serverChatMsgId: null !== pt && void 0 !== pt ? pt : void 0,
-           worldCodeLineId: null !== ht && void 0 !== ht ? ht : void 0,
+           serverChatMsgId: null !== nN && void 0 !== nN ? nN : void 0,
+           worldCodeLineId: null !== eN && void 0 !== eN ? eN : void 0,
```

#### 129. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L983-L985` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L983-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L983-L985) · [Before (L983-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L983-L985)

```diff
-       null !== pt && et.m.bm("chat", pt, !0)
-     })), (0, ft.m)(kt.wc.ChatRemoved, (tt => {
-       if (tt.payloadKind === mt.nc.Msgpack) {
+       null !== nN && FN.k.dr("chat", nN, !0)
+     })), (0, jN.l)(fN.uc.ChatRemoved, (NN => {
+       if (NN.payloadKind === rN.kc.Msgpack) {
```

#### 130. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L989` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L989) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L989)

```diff
-         et.m.bm("chatRemoved", pt, !0)
+         FN.k.dr("chatRemoved", nN, !0)
```

#### 131. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L993)

```diff
-         chatReceived: (0, Gt.m)((function(tt) {
+         chatReceived: (0, HN.j)((function(NN) {
```

#### 132. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L997` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L997) · [Before (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L997)

```diff
-             name: null !== (pt = rt.c.getName(tt)) && void 0 !== pt ? pt : null,
+             name: null !== (nN = BN.f.getName(NN)) && void 0 !== nN ? nN : null,
```

#### 133. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L999) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L999)

```diff
-             profileEffect: null !== (ht = null === (Lt = (0, rt.g)(tt)) || void 0 === Lt ? void 0 : Lt.profileEffect) && void 0 !== ht ? ht : null
+             profileEffect: null !== (eN = null === (tN = (0, BN.i)(NN)) || void 0 === tN ? void 0 : tN.profileEffect) && void 0 !== eN ? eN : null
```

#### 134. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1002` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1002) · [Before (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1002)

```diff
-         chatRemoved: Gt.o
+         chatRemoved: HN.l
```

#### 135. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1008) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1008)

```diff
-             Jk: Lt,
+             tr: tN,
```

#### 136. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1011` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1011) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1011)

```diff
-           return null !== (pt = null === (ht = (0, bt.k)()) || void 0 === ht ? void 0 : ht.clientApi.sendChat(Lt, Rt)) && void 0 !== pt && pt
+           return null !== (nN = null === (eN = (0, uN.i)()) || void 0 === eN ? void 0 : eN.clientApi.sendChat(tN, ON)) && void 0 !== nN && nN
```

#### 137. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1014-L1017` → after: `L1014-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1014-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1014-L1017) · [Before (L1014-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1014-L1017)

```diff
-     var qt = ht(864),
-       ot = ht(2419),
-       It = ht(45426),
-       Qt = ht(44183);
+     var RN = eN(888),
+       XN = eN(2468),
+       YN = eN(45324),
+       gN = eN(44160);
```

#### 138. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1022` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1022) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1022)

```diff
-           const ht = (0, bt.k)();
+           const eN = (0, uN.i)();
```

#### 139. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1025-L1026` → after: `L1025-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1025-L1026) · [Before (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1025-L1026)

```diff
-           if (0 !== (It.y.playerFlags(Lt.apiView, 0) & It.Td.Crouching)) return !1;
-           const Rt = Lt.queries.directorEntity(Lt.localId) >= It.Fb.BYTES ? Lt.memoryData(Lt.scratch(), It.Fb.BYTES, 8, "the local player's DirectorEntity") : null;
+           if (0 !== (YN.v.playerFlags(tN.apiView, 0) & YN.Td.Crouching)) return !1;
+           const ON = tN.queries.directorEntity(tN.localId) >= YN.vb.BYTES ? tN.memoryData(tN.scratch(), YN.vb.BYTES, 8, "the local player's DirectorEntity") : null;
```

#### 140. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1028-L1029` → after: `L1028-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1028-L1029) · [Before (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1028-L1029)

```diff
-           for (let At = 0; At < 3; At++) Yt[At] = It.Fb.feet(Rt, 0, At);
-           return Yt[1] += It.Fb.eyeHeight(Rt, 0), (0, Qt.d)(Yt, tt, null !== (pt = ot.d.get("blockReach")) && void 0 !== pt ? pt : qt.e.Ci)
+           for (let VN = 0; VN < 3; VN++) JN[VN] = YN.vb.feet(ON, 0, VN);
+           return JN[1] += YN.vb.eyeHeight(ON, 0), (0, gN.e)(JN, NN, null !== (nN = XN.e.get("blockReach")) && void 0 !== nN ? nN : RN.d.gh)
```

#### 141. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1035` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1035) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1035)

```diff
-           null === (pt = (0, bt.k)()) || void 0 === pt || pt.clickCodeBlock(tt)
+           null === (nN = (0, uN.i)()) || void 0 === nN || nN.clickCodeBlock(NN)
```

#### 142. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1038-L1045` → after: `L1038-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1038-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1038-L1045) · [Before (L1038-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1038-L1045)

```diff
-     var Mt = ht(45440),
-       Ct = ht(45670),
-       jt = ht(741),
-       lt = ht(43370),
-       Xt = ht(7129),
-       st = ht(45445),
-       dt = ht(45432),
-       Wt = ht(45451);
+     var ZN = eN(45343),
+       bN = eN(45590),
+       GN = eN(757),
+       sN = eN(43381),
+       cN = eN(7200),
+       oN = eN(45358),
+       yN = eN(45335),
+       CN = eN(45365);
```

#### 143. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1052) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1052)

```diff
-         if ("St" === tt) {
+         if ("aN" === NN) {
```

#### 144. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1057` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1057) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1057)

```diff
-           } = ht.St, At = Object.keys(tt)[0], bt = tt[At];
+           } = eN.aN, VN = Object.keys(NN)[0], uN = NN[VN];
```

#### 145. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1070)

```diff
-         return null !== (pt = null === (ht = (0, bt.k)()) || void 0 === ht ? void 0 : ht.renderFrame.projectWorldPosToScreenPos(tt)) && void 0 !== pt ? pt : {
+         return null !== (nN = null === (eN = (0, uN.i)()) || void 0 === eN ? void 0 : eN.renderFrame.projectWorldPosToScreenPos(NN)) && void 0 !== nN ? nN : {
```

#### 146. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1079-L1087` → after: `L1079-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1079-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1079-L1087) · [Before (L1079-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1079-L1087)

```diff
-       gt || (gt = !0, (0, ft.m)(kt.wc.ProgressBarUpdate, (tt => {
-         const pt = (0, Wt.j)(tt);
-         (0, Wt.e)(pt) && et.m.bm("progressBarUpdate", pt, !0)
-       })), (0, ft.m)(st.v, (tt => {
-         const pt = (0, Wt.h)(st.v, tt);
-         pt && et.m.bm("middleScreenBarInitiate", {
-           duration: pt.eL,
-           kL: pt.kL,
-           horizBarRemOffset: pt.mL
+       pN || (pN = !0, (0, jN.l)(fN.uc.ProgressBarUpdate, (NN => {
+         const nN = (0, CN.g)(NN);
+         (0, CN.c)(nN) && FN.k.dr("progressBarUpdate", nN, !0)
+       })), (0, jN.l)(oN.x, (NN => {
+         const nN = (0, CN.e)(oN.x, NN);
+         nN && FN.k.dr("middleScreenBarInitiate", {
+           duration: nN.rt,
+           dt: nN.dt,
+           horizBarRemOffset: nN.Lt
```

#### 147. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1089-L1092` → after: `L1089-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1089-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1089-L1092) · [Before (L1089-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1089-L1092)

```diff
-       })), (0, ft.m)(kt.wc.RemoveMiddleScreenBar, (() => {
-         et.m.bm("middleScreenBarRemove")
-       })), (0, ft.m)(st._, (tt => {
-         const pt = (0, Wt.h)(st._, tt);
+       })), (0, jN.l)(fN.uc.RemoveMiddleScreenBar, (() => {
+         FN.k.dr("middleScreenBarRemove")
+       })), (0, jN.l)(oN._, (NN => {
+         const nN = (0, CN.e)(oN._, NN);
```

#### 148. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1095-L1097` → after: `L1095-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1095-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1095-L1097) · [Before (L1095-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1095-L1097)

```diff
-           const tt = pt.Dt ? null === (ht = (0, bt.k)()) || void 0 === ht ? void 0 : ht.renderFrame.projectDirectionToScreenPos(pt.Dt) : void 0;
-           et.m.bm("sendHitmarker", {
-             Bt: pt.Bt,
+           const NN = nN.RN ? null === (eN = (0, uN.i)()) || void 0 === eN ? void 0 : eN.renderFrame.projectDirectionToScreenPos(nN.RN) : void 0;
+           FN.k.dr("sendHitmarker", {
+             hN: nN.hN,
```

#### 149. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1101-L1102` → after: `L1101-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1101-L1102) · [Before (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1101-L1102)

```diff
-       })), (0, ft.m)(st.db, (tt => {
-         const pt = (0, Wt.h)(st.db, tt);
+       })), (0, jN.l)(oN.eb, (NN => {
+         const nN = (0, CN.e)(oN.eb, NN);
```

#### 150. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1108-L1109` → after: `L1108-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1108-L1109) · [Before (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1108-L1109)

```diff
-             Et: Rt,
-             pp: At
+             xN: ON,
+             mN: VN
```

#### 151. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1111` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1111) · [Before (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1111)

```diff
-           et.m.bm("setDirectionArrow", {
+           FN.k.dr("setDirectionArrow", {
```

#### 152. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1116) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1116)

```diff
-             pp: At
+             mN: VN
```

#### 153. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1119-L1121` → after: `L1119-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1119-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1119-L1121) · [Before (L1119-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1119-L1121)

```diff
-       })), (0, ft.m)(st.g, (tt => {
-         const pt = (0, Wt.h)(st.g, tt);
-         pt && et.m.bm("clearDirectionArrow", {
+       })), (0, jN.l)(oN.i, (NN => {
+         const nN = (0, CN.e)(oN.i, NN);
+         nN && FN.k.dr("clearDirectionArrow", {
```

#### 154. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1124-L1129` → after: `L1124-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1124-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1124-L1129) · [Before (L1124-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1124-L1129)

```diff
-       })), (0, ft.m)(st.o, (tt => {
-         const pt = (0, Wt.h)(st.o, tt);
-         pt && et.m.bm("flyingMiddleMessage", {
-           content: ut(pt.lA),
-           XA: pt.XA,
-           sA: pt.sA
+       })), (0, jN.l)(oN.r, (NN => {
+         const nN = (0, CN.e)(oN.r, NN);
+         nN && FN.k.dr("flyingMiddleMessage", {
+           content: MN(nN.DV),
+           pV: nN.pV,
+           vV: nN.vV
```

#### 155. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1131-L1132` → after: `L1131-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1131-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1131-L1132) · [Before (L1131-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1131-L1132)

```diff
-       })), (0, ft.m)(kt.wc.WorldVariation, (tt => {
-         const pt = (0, Wt.j)(tt);
+       })), (0, jN.l)(fN.uc.WorldVariation, (NN => {
+         const nN = (0, CN.g)(NN);
```

#### 156. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1135` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1135) · [Before (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1135)

```diff
-             message: `Currently loaded as variation: ${pt}`,
+             message: `Currently loaded as variation: ${nN}`,
```

#### 157. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1138` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1138) · [Before (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1138)

```diff
-           et.m.bm("showPermanentBottomMessage", tt, !0)
+           FN.k.dr("showPermanentBottomMessage", NN, !0)
```

#### 158. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1140-L1141` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1140-L1141) · [Before (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1140-L1141)

```diff
-       })), (0, ft.m)(st.H, (tt => {
-         const pt = (0, Wt.h)(st.H, tt);
+       })), (0, jN.l)(oN.I, (NN => {
+         const nN = (0, CN.e)(oN.I, NN);
```

#### 159. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1146` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1146) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1146)

```diff
-           } = (0, lt.e)(pt), Rt = {
+           } = (0, sN.f)(nN), ON = {
```

#### 160. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1149-L1150` → after: `L1149-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1149-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1149-L1150) · [Before (L1149-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1149-L1150)

```diff
-           for (const At of lt.c) Rt[At] && (Rt[At] = ut(Rt[At]));
-           Xt.d.queueQTE(tt, ht, Rt).getResult().then((pt => {
+           for (const VN of sN.d) ON[VN] && (ON[VN] = MN(ON[VN]));
+           cN.b.queueQTE(NN, eN, ON).getResult().then((nN => {
```

#### 161. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1152` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1152) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1152)

```diff
-             "boolean" === typeof pt && (null === (ht = (0, bt.k)()) || void 0 === ht || ht.send(dt.c.QteResponse, {
+             "boolean" === typeof nN && (null === (eN = (0, uN.i)()) || void 0 === eN || eN.send(yN.c.QteResponse, {
```

#### 162. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1157-L1160` → after: `L1157-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1157-L1160) · [Before (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1157-L1160)

```diff
-         }(pt.id, pt.DR)
-       })), (0, ft.m)(st.P, (tt => {
-         const pt = (0, Wt.h)(st.P, tt);
-         "number" === typeof pt && Xt.d.cancelQTE(pt)
+         }(nN.id, nN.CO)
+       })), (0, jN.l)(oN.U, (NN => {
+         const nN = (0, CN.e)(oN.U, NN);
+         "number" === typeof nN && cN.b.cancelQTE(nN)
```

#### 163. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1162-L1167` → after: `L1162-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1162-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1162-L1167) · [Before (L1162-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1162-L1167)

```diff
-         Xt.d.reset()
-       })), (0, ft.i)((() => {
-         Xt.d.reset()
-       })), (0, ft.m)(kt.wc.EditItemCraftingRecipes, (tt => {
-         const pt = (0, Wt.j)(tt);
-         (0, Wt.e)(pt) && et.m.bm("craftingRecipesEdited", {
+         cN.b.reset()
+       })), (0, jN.h)((() => {
+         cN.b.reset()
+       })), (0, jN.l)(fN.uc.EditItemCraftingRecipes, (NN => {
+         const nN = (0, CN.g)(NN);
+         (0, CN.c)(nN) && FN.k.dr("craftingRecipesEdited", {
```

#### 164. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1171-L1174` → after: `L1171-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1171-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1171-L1174) · [Before (L1171-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1171-L1174)

```diff
-       })), (0, ft.m)(st.N, (tt => {
-         const pt = (0, Wt.h)(st.N, tt);
-         pt && et.m.bm("craftingRecipesEdited", {
-           itemName: pt.yA,
+       })), (0, jN.l)(oN.T, (NN => {
+         const nN = (0, CN.e)(oN.T, NN);
+         nN && FN.k.dr("craftingRecipesEdited", {
+           itemName: nN.mV,
```

#### 165. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1179` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1179) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1179)

```diff
-     var nt = ht(22);
+     var IN = eN(21);
```

#### 166. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1195` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1195) · [Before (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1195)

```diff
-       return It.y.playerFlags(tt.api.apiView, 0)
+       return YN.v.playerFlags(NN.api.apiView, 0)
```

#### 167. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1200) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1200)

```diff
-             ht = tt.freeCameraAllowed() && null === nt.b.get("scriptedCameraFacing");
+             eN = NN.freeCameraAllowed() && null === IN.d.get("scriptedCameraFacing");
```

#### 168. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1202` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1202) · [Before (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1202)

```diff
-         }), vt[0], (tt => (0, At.v)(tt)))
+         }), SN[0], (NN => (0, VN.r)(NN)))
```

#### 169. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1207` → after: `L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1207) · [Before (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1207)

```diff
-           null === (pt = (0, bt.k)()) || void 0 === pt || pt.setFreeCameraMovesFly(tt)
+           null === (nN = (0, uN.i)()) || void 0 === nN || nN.setFreeCameraMovesFly(NN)
```

#### 170. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1212` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1212) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1212)

```diff
-           const tt = (0, bt.k)();
+           const NN = (0, uN.i)();
```

#### 171. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1216` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1216) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1216)

```diff
-     var xt = ht(43550);
+     var xN = eN(43545);
```

#### 172. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1221) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1221)

```diff
-       const tt = (0, bt.k)();
+       const NN = (0, uN.i)();
```

#### 173. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1223` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1223) · [Before (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1223)

```diff
-       const pt = 0 !== (It.y.playerFlags(tt.api.apiView, 0) & It.Td.FreeCam);
+       const nN = 0 !== (YN.v.playerFlags(NN.api.apiView, 0) & YN.Td.FreeCam);
```

#### 174. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1226-L1231` → after: `L1226-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1226-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1226-L1231) · [Before (L1226-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1226-L1231)

```diff
-     var zt = ht(432),
-       Et = ht(41157),
-       St = ht(2429);
-     var Jt = ht(42600),
-       tp = ht(45679),
-       pp = ht(45465);
+     var mN = eN(448),
+       WN = eN(41197),
+       zN = eN(2482);
+     var qN = eN(42589),
+       AN = eN(45595),
+       Nn = eN(45388);
```

#### 175. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1242` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1242) · [Before (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1242)

```diff
-         label: null !== (pt = (0, tp.e)(tt, "interactionPrompt")) && void 0 !== pt ? pt : null
+         label: null !== (nN = (0, AN.c)(NN, "interactionPrompt")) && void 0 !== nN ? nN : null
```

#### 176. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1246-L1247` → after: `L1246-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1246-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1246-L1247) · [Before (L1246-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1246-L1247)

```diff
-       [It.Fc.Open, {
-         label: Gt.f.open
+       [YN.Ac.Open, {
+         label: HN.d.open
```

#### 177. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1249-L1250` → after: `L1249-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1249-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1249-L1250) · [Before (L1249-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1249-L1250)

```diff
-       [It.Fc.Close, {
-         label: Gt.f.close
+       [YN.Ac.Close, {
+         label: HN.d.close
```

#### 178. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1252-L1253` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1252-L1253) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1252-L1253)

```diff
-       [It.Fc.Milk, {
-         label: Gt.f.milk
+       [YN.Ac.Milk, {
+         label: HN.d.milk
```

#### 179. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1255-L1256` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1255-L1256) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1255-L1256)

```diff
-       [It.Fc.Shear, {
-         label: Gt.f.shear
+       [YN.Ac.Shear, {
+         label: HN.d.shear
```

#### 180. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1258-L1259` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1258-L1259) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1258-L1259)

```diff
-       [It.Fc.Tame, {
-         label: Gt.f.tame
+       [YN.Ac.Tame, {
+         label: HN.d.tame
```

#### 181. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1261-L1262` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1261-L1262) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1261-L1262)

```diff
-       [It.Fc.Feed, {
-         label: Gt.f.feed
+       [YN.Ac.Feed, {
+         label: HN.d.feed
```

#### 182. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1264-L1265` → after: `L1264-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1264-L1265) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1264-L1265)

```diff
-       [It.Fc.Ride, {
-         label: Gt.f.ride
+       [YN.Ac.Ride, {
+         label: HN.d.ride
```

#### 183. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1270` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1270) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1270)

```diff
-         this.target = hp, this.Vk = It.kd, this.optionName = null, this.pickaxe = new Gt.b
+         this.target = nn, this.zf = YN.hd, this.optionName = null, this.pickaxe = new HN.b
```

#### 184. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1274-L1276` → after: `L1274-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1274-L1276) · [Before (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1274-L1276)

```diff
-         const ht = It.y.targetBlockId(tt.api.apiView, 0);
-         ht !== this.Vk && (this.Vk = ht, this.optionName = ht === It.kd ? null : `${tt.tables.getMetaInfo(ht).rootName}CrosshairText`);
-         const Lt = null === this.optionName ? null : null !== (pt = tt.tables.getClientOption(this.optionName)) && void 0 !== pt ? pt : null;
+         const eN = YN.v.targetBlockId(NN.api.apiView, 0);
+         eN !== this.zf && (this.zf = eN, this.optionName = eN === YN.hd ? null : `${NN.tables.getMetaInfo(eN).rootName}CrosshairText`);
+         const tN = null === this.optionName ? null : null !== (nN = NN.tables.getClientOption(this.optionName)) && void 0 !== nN ? nN : null;
```

#### 185. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1279` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1279) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1279)

```diff
-           if (0 === (It.y.playerFlags(tt.api.apiView, 0) & It.Td.Breaking) || pt === It.kd || 0 === pt) return null;
+           if (0 === (YN.v.playerFlags(NN.api.apiView, 0) & YN.Td.Breaking) || nN === YN.hd || 0 === nN) return null;
```

#### 186. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1286-L1287` → after: `L1286-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1286-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1286-L1287) · [Before (L1286-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1286-L1287)

```diff
-             Gt = null !== (Lt = At.getItemStat(bt, "harvestLevel")) && void 0 !== Lt ? Lt : 0;
-           return (0, zt.Qc)({
+             HN = null !== (tN = VN.getItemStat(uN, "harvestLevel")) && void 0 !== tN ? tN : 0;
+           return (0, mN.id)({
```

#### 187. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1293` → after: `L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1293) · [Before (L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1293)

```diff
-           }) && null !== (Rt = Et.o[Gt]) && void 0 !== Rt ? Rt : null
+           }) && null !== (ON = WN.w[HN]) && void 0 !== ON ? ON : null
```

#### 188. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1298-L1300` → after: `L1298-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1298-L1300) · [Before (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1298-L1300)

```diff
-           return ht === It.Fc.Entity ? Rp(tt.promptEntity) : ht === It.Fc.TameWith ? {
-             label: (0, Gt.t)(tt.tables.nameOfId(tt.interactIcon))
-           } : null !== (pt = Ap.get(ht)) && void 0 !== pt ? pt : null
+           return eN === YN.Ac.Entity ? tn(NN.promptEntity) : eN === YN.Ac.TameWith ? {
+             label: (0, HN.p)(NN.tables.nameOfId(NN.interactIcon))
+           } : null !== (nN = On.get(eN)) && void 0 !== nN ? nN : null
```

#### 189. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1302)

```diff
-         return this.target = (0, St.l)(this.target, {
+         return this.target = (0, zN.k)(this.target, {
```

#### 190. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1313` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1313) · [Before (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1313)

```diff
-           return null !== (tt = null === (pt = Up) || void 0 === pt ? void 0 : pt.target) && void 0 !== tt ? tt : hp
+           return null !== (NN = null === (nN = un) || void 0 === nN ? void 0 : nN.target) && void 0 !== NN ? NN : nn
```

#### 191. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1318` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1318) · [Before (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1318)

```diff
-           const ht = (0, Ot.j)((ht => {
+           const eN = (0, LN.i)((eN => {
```

#### 192. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1321` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1321) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1321)

```diff
-             const Rt = (0, At.y)((() => {
+             const ON = (0, VN.u)((() => {
```

#### 193. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1336-L1339` → after: `L1336-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1336-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1336-L1339) · [Before (L1336-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1336-L1339)

```diff
-         health: Gt.q,
-         aura: Gt.i,
-         hotbar: pp.b.states.hotbar,
-         heldItemAim: pp.b.states.heldItemAim,
+         health: HN.n,
+         aura: HN.f,
+         hotbar: Nn.e.states.hotbar,
+         heldItemAim: Nn.e.states.heldItemAim,
```

#### 194. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1341` → after: `L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1341) · [Before (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1341)

```diff
-           const pt = () => 0 !== (It.y.playerFlags(tt.apiView, 0) & It.Td.Crouching);
+           const nN = () => 0 !== (YN.v.playerFlags(NN.apiView, 0) & YN.Td.Crouching);
```

#### 195. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1346` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1346) · [Before (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1346)

```diff
-               return (0, At.v)((() => {
+               return (0, VN.r)((() => {
```

#### 196. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1352` → after: `L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1352) · [Before (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1352)

```diff
-         }(tt.api).current), !1, (tt => (0, At.v)(tt))),
+         }(NN.api).current), !1, (NN => (0, VN.r)(NN))),
```

#### 197. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1354-L1357` → after: `L1354-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1354-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1354-L1357) · [Before (L1354-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1354-L1357)

```diff
-           const pt = It.y.playerFlags(tt.apiView, 0);
-           return (0, Gt.p)(0 !== (pt & It.Td.CanFly), 0 !== (pt & It.Td.Flying))
-         }(tt.api)), (0, Gt.p)(!1, !1), (tt => (0, At.v)(tt))),
-         gliderBoostFuel: (0, Ot.d)((tt => () => It.y.gliderBoostFuel(tt.api.apiView, 0)), 0, (tt => (0, At.v)(tt))),
+           const nN = YN.v.playerFlags(NN.apiView, 0);
+           return (0, HN.m)(0 !== (nN & YN.Td.CanFly), 0 !== (nN & YN.Td.Flying))
+         }(NN.api)), (0, HN.m)(!1, !1), (NN => (0, VN.r)(NN))),
+         gliderBoostFuel: (0, LN.d)((NN => () => YN.v.gliderBoostFuel(NN.api.apiView, 0)), 0, (NN => (0, VN.r)(NN))),
```

#### 198. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1361-L1364` → after: `L1361-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1361-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1361-L1364) · [Before (L1361-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1361-L1364)

```diff
-         hotbarSlotRequested: pp.b.events.hotbarSlotRequested,
-         hotbarScrolled: pp.b.events.hotbarScrolled,
-         numberKeyPressed: pp.b.events.numberKeyPressed,
-         shotDamageToShow: (0, Gt.r)((tt => !0 === (0, tp.e)(tt, "showDamageAmounts")))
+         hotbarSlotRequested: Nn.e.events.hotbarSlotRequested,
+         hotbarScrolled: Nn.e.events.hotbarScrolled,
+         numberKeyPressed: Nn.e.events.numberKeyPressed,
+         shotDamageToShow: (0, HN.o)((NN => !0 === (0, AN.c)(NN, "showDamageAmounts")))
```

#### 199. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1367` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1367) · [Before (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1367)

```diff
-         selectHotbarSlot: pp.b.commands.selectHotbarSlot,
+         selectHotbarSlot: Nn.e.commands.selectHotbarSlot,
```

#### 200. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1375` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1375) · [Before (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1375)

```diff
-           const Lt = (0, bt.k)(),
+           const tN = (0, uN.i)(),
```

#### 201. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1379-L1380` → after: `L1379-L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1379-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1379-L1380) · [Before (L1379-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1379-L1380)

```diff
-             Ut = 0 !== (It.y.playerFlags(At, 0) & It.Td.Breaking);
-           return ep.read(performance.now(), Ut, It.y.momentumFrac(At, 0))
+             KN = 0 !== (YN.v.playerFlags(VN, 0) & YN.Td.Breaking);
+           return Hn.read(performance.now(), KN, YN.v.momentumFrac(VN, 0))
```

#### 202. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1383` → after: `L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1383) · [Before (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1383)

```diff
-     var rp = ht(45428);
+     var Ln = eN(45331);
```

#### 203. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1387` → after: `L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1387) · [Before (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1387)

```diff
-         null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.LobbyManage, tt)
+         null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.LobbyManage, NN)
```

#### 204. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1390-L1395` → after: `L1390-L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1390-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1390-L1395) · [Before (L1390-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1390-L1395)

```diff
-     var Kp = ht(752),
-       ip = ht(40530),
-       qp = ht(11419),
-       op = ht(1982),
-       Ip = ht(3914),
-       Qp = ht(7150);
+     var jn = eN(772),
+       Tn = eN(40561),
+       hn = eN(11605),
+       Rn = eN(2004),
+       Xn = eN(3970),
+       Yn = eN(7222);
```

#### 205. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1403` → after: `L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1403) · [Before (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1403)

```diff
-       "inGame" !== nt.b.get("gameState") || (0, op.s)() || et.m.bm("ctrlCrouchWithoutFullscreen")
+       "inGame" !== IN.d.get("gameState") || (0, Rn.v)() || FN.k.dr("ctrlCrouchWithoutFullscreen")
```

#### 206. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1409` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1409) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1409)

```diff
-             Mp && (Mp = !1, et.m.bm("requestEmoteWheelHoldOpen"))
+             Zn && (Zn = !1, FN.k.dr("requestEmoteWheelHoldOpen"))
```

#### 207. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1413) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1413)

```diff
-           et.m.bm("toggleFullCoordinateOverlay")
+           FN.k.dr("toggleFullCoordinateOverlay")
```

#### 208. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1416` → after: `L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1416) · [Before (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1416)

```diff
-           (0, ip.b)() || et.m.bm("YKeyPressed")
+           (0, Tn.c)() || FN.k.dr("YKeyPressed")
```

#### 209. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1419` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1419) · [Before (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1419)

```diff
-           (0, ip.b)() || et.m.bm("XKeyPressed")
+           (0, Tn.c)() || FN.k.dr("XKeyPressed")
```

#### 210. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1423-L1424` → after: `L1423-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1423-L1424) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1423-L1424)

```diff
-           et.m.bm("mouseState", {
-             fb: Kp.b.DownFirePrimary,
+           FN.k.dr("mouseState", {
+             iu: jn.b.DownFirePrimary,
```

#### 211. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1429-L1430` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1429-L1430) · [Before (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1429-L1430)

```diff
-           et.m.bm("mouseState", {
-             fb: Kp.b.DownFireSecondary,
+           FN.k.dr("mouseState", {
+             iu: jn.b.DownFireSecondary,
```

#### 212. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1435-L1436` → after: `L1435-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1435-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1435-L1436) · [Before (L1435-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1435-L1436)

```diff
-           et.m.bm("mouseState", {
-             fb: Kp.b.TouchDownLong,
+           FN.k.dr("mouseState", {
+             iu: jn.b.TouchDownLong,
```

#### 213. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1443` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1443) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1443)

```diff
-           Bp(!1), Mp ? (Mp = !1, (0, qp.b)() || et.m.bm("requestEmoteWheelHoldOpen")) : et.m.bm("requestEmoteWheelHoldRelease")
+           Jn(!1), Zn ? (Zn = !1, (0, hn.e)() || FN.k.dr("requestEmoteWheelHoldOpen")) : FN.k.dr("requestEmoteWheelHoldRelease")
```

#### 214. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1447-L1448` → after: `L1447-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1447-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1447-L1448) · [Before (L1447-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1447-L1448)

```diff
-           et.m.bm("mouseState", {
-             fb: Kp.b.UpFirePrimary,
+           FN.k.dr("mouseState", {
+             iu: jn.b.UpFirePrimary,
```

#### 215. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1453-L1454` → after: `L1453-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1453-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1453-L1454) · [Before (L1453-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1453-L1454)

```diff
-           et.m.bm("mouseState", {
-             fb: Kp.b.UpFireSecondary,
+           FN.k.dr("mouseState", {
+             iu: jn.b.UpFireSecondary,
```

#### 216. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1459-L1460` → after: `L1459-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1459-L1460) · [Before (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1459-L1460)

```diff
-           et.m.bm("mouseState", {
-             fb: Kp.b.UpFirePrimary,
+           FN.k.dr("mouseState", {
+             iu: jn.b.UpFirePrimary,
```

#### 217. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1468-L1470` → after: `L1468-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1468-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1468-L1470) · [Before (L1468-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1468-L1470)

```diff
-       lp || (lp = !0, (0, Qp.f)((tt => {
-         if ((0, Rt.e)()) return;
-         const pt = (0, Qp.d)(tt) ? "primary-fire" : tt.action;
+       sn || (sn = !0, (0, Yn.i)((NN => {
+         if ((0, ON.c)()) return;
+         const nN = (0, Yn.f)(NN) ? "primary-fire" : NN.action;
```

#### 218. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1473` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1473) · [Before (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1473)

```diff
-           if (0 === (tt.flags & Ip.c.Synthetic)) {
+           if (0 === (NN.flags & Xn.e.Synthetic)) {
```

#### 219. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1480-L1486` → after: `L1480-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1480-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1480-L1486) · [Before (L1480-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1480-L1486)

```diff
-     var sp = ht(424),
-       dp = ht(97),
-       Wp = ht(3990),
-       Pp = ht(39),
-       gp = ht(45553),
-       Fp = ht(1613),
-       np = ht(3933);
+     var yn = eN(435),
+       Cn = eN(125),
+       Mn = eN(4050),
+       Dn = eN(40),
+       pn = eN(45463),
+       vn = eN(1650),
+       In = eN(3990);
```

#### 220. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1491` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1491) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1491)

```diff
-         null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.CodeCollab, (0, dt.l)(tt), (0, np.g)(tt))
+         null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.CodeCollab, (0, yN.p)(NN), (0, In.g)(NN))
```

#### 221. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1494-L1495` → after: `L1494-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1494-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1494-L1495) · [Before (L1494-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1494-L1495)

```diff
-     var yp = ht(43441),
-       Np = ht(11327);
+     var Un = eN(43449),
+       Qn = eN(11509);
```

#### 222. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1501` → after: `L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1501) · [Before (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1501)

```diff
-       return "inGame" === nt.b.get("gameState") && !(0, ip.b)()
+       return "inGame" === IN.d.get("gameState") && !(0, Tn.c)()
```

#### 223. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1505` → after: `L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1505) · [Before (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1505)

```diff
-           (0, op.K)(tt, "inventory", (0, rp.j)())
+           (0, Rn.U)(NN, "inventory", (0, Ln.o)())
```

#### 224. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1508` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1508) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1508)

```diff
-           wp && Vp() && (0, op.I)(tt, sp.q.SHOP, !wp.shopIsEmpty(ot.d.get("shopInfo")))
+           xn && En() && (0, Rn.S)(NN, yn.o.SHOP, !xn.shopIsEmpty(XN.e.get("shopInfo")))
```

#### 225. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1512-L1515` → after: `L1512-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1512-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1512-L1515) · [Before (L1512-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1512-L1515)

```diff
-           Vp() && (0, op.O)(tt, (0, yp.c)({
-             lobbyLeaderboardInfo: ot.d.get("lobbyLeaderboardInfo"),
-             lobbyManage: ot.d.get("lobbyManage")
-           }), null !== (pt = null === (ht = wp) || void 0 === ht ? void 0 : ht.getClientGameLeaderboardKey()) && void 0 !== pt ? pt : null)
+           En() && (0, Rn.V)(NN, (0, Un.d)({
+             lobbyLeaderboardInfo: XN.e.get("lobbyLeaderboardInfo"),
+             lobbyManage: XN.e.get("lobbyManage")
+           }), null !== (nN = null === (eN = xn) || void 0 === eN ? void 0 : eN.getClientGameLeaderboardKey()) && void 0 !== nN ? nN : null)
```

#### 226. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1520` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1520) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1520)

```diff
-           ht ? (0, op.Q)(tt, !0, ht) : (0, op.K)(tt, "retentionFeatures", !(!ot.d.get("_tasks") && !ot.d.get("_availableLeaderboards")))
+           eN ? (0, Rn.W)(NN, !0, eN) : (0, Rn.U)(NN, "retentionFeatures", !(!XN.e.get("_tasks") && !XN.e.get("_availableLeaderboards")))
```

#### 227. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1522` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1522) · [Before (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1522)

```diff
-         OpenInviteLink: Wp.g,
+         OpenInviteLink: Mn.c,
```

#### 228. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1525` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1525) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1525)

```diff
-             const pt = (0, bt.k)(),
+             const nN = (0, uN.i)(),
```

#### 229. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1528-L1529` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1528-L1529) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1528-L1529)

```diff
-             (0, op.Q)(tt, null !== Lt && (0, np.e)((0, Fp.d)()), (() => {
-               (0, np.i)(Lt, "key")
+             (0, Rn.W)(NN, null !== tN && (0, In.c)((0, vn.b)()), (() => {
+               (0, In.k)(tN, "key")
```

#### 230. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1534` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1534) · [Before (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1534)

```diff
-           et.m.bm("showUi", !1)
+           FN.k.dr("showUi", !1)
```

#### 231. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1539` → after: `L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1539) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1539)

```diff
-           et.m.bm("showUi", !0)
+           FN.k.dr("showUi", !0)
```

#### 232. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1544` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1544) · [Before (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1544)

```diff
-       xp || (xp = !0, ht.e(189).then((() => ht(68380))).then((tt => {
+       an || (an = !0, eN.e(189).then((() => eN(68466))).then((NN => {
```

#### 233. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1548-L1550` → after: `L1548-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1548-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1548-L1550) · [Before (L1548-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1548-L1550)

```diff
-       })), (0, gp.B)((tt => {
-         tt || !(0, gp.h)() || (0, dp.isMobile)() || !Pp.g.getItem("disableFullscreen") || (0, op.q)() || nt.b.set({
-           openEverythingMenuName: sp.q.SETTINGS
+       })), (0, pn.y)((NN => {
+         NN || !(0, pn.g)() || (0, Cn.isMobile)() || !Dn.h.getItem("disableFullscreen") || (0, Rn.s)() || IN.d.set({
+           openEverythingMenuName: yn.o.SETTINGS
```

#### 234. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1552` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1552) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1552)

```diff
-       })), (0, Qp.f)((tt => {
+       })), (0, Yn.i)((NN => {
```

#### 235. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1559) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1559)

```diff
-         (0, Rt.e)() || (ht ? null === (At = cp[pt]) || void 0 === At || At.call(cp, function(tt) {
+         (0, ON.c)() || (eN ? null === (VN = mn[nN]) || void 0 === VN || VN.call(mn, function(NN) {
```

#### 236. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1564` → after: `L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1564) · [Before (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1564)

```diff
-               event: (0, Np.d)("inputAction")
+               event: (0, Qn.c)("inputAction")
```

#### 237. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1574-L1576` → after: `L1574-L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1574-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1574-L1576) · [Before (L1574-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1574-L1576)

```diff
-     var Ep = ht(43366),
-       Sp = ht(43356),
-       Jp = ht(43353);
+     var qn = eN(43372),
+       An = eN(43361),
+       Ne = eN(43354);
```

#### 238. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1580)

```diff
-         null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.CompleteTask, (0, dt.m)(tt))
+         null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.CompleteTask, (0, yN.t)(NN))
```

#### 239. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1588-L1590` → after: `L1588-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1588-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1588-L1590) · [Before (L1588-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1588-L1590)

```diff
-         null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.GeneralCookieSet, (0, dt.w)({
-           qk: ht,
-           Ik: Lt
+         null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.GeneralCookieSet, (0, yN.A)({
+           Rf: eN,
+           Xf: tN
```

#### 240. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1595` → after: `L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1595) · [Before (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1595)

```diff
-         null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.AchievementRequest, (0, dt.f)(JSON.stringify(tt)))
+         null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.AchievementRequest, (0, yN.f)(JSON.stringify(NN)))
```

#### 241. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1601` → after: `L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1601) · [Before (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1601)

```diff
-           Ae: Lt
+           dF: tN
```

#### 242. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1603-L1606` → after: `L1603-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1603-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1603-L1606) · [Before (L1603-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1603-L1606)

```diff
-         null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.UiRequestResp, (0, dt.V)({
-           Ck: ht,
-           jk: Lt,
-           lk: 5
+         null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.UiRequestResp, (0, yN.ab)({
+           bf: eN,
+           Gf: tN,
+           sf: 5
```

#### 243. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1613` → after: `L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1613) · [Before (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1613)

```diff
-           Ae: Lt
+           dF: tN
```

#### 244. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1615` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1615) · [Before (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1615)

```diff
-         null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.UiRequestResponded, (0, dt.U)({
+         null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.UiRequestResponded, (0, yN.Y)({
```

#### 245. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1617` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1617) · [Before (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1617)

```diff
-           Ae: Lt
+           dF: tN
```

#### 246. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1627` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1627) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1627)

```diff
-         null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.LeaderboardRequest, {
+         null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.LeaderboardRequest, {
```

#### 247. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1635` → after: `L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1635) · [Before (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1635)

```diff
-     const hh = qt.e.Bi / 2,
+     const te = RN.d.Rh / 2,
```

#### 248. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1646` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1646) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1646)

```diff
-         const tt = (0, bt.k)();
+         const NN = (0, uN.i)();
```

#### 249. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1662` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1662) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1662)

```diff
-           const Tt = ht.Vk(At, Gt, mt);
+           const dN = eN.zf(VN, HN, rN);
```

#### 250. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1668-L1669` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1668-L1669) · [Before (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1668-L1669)

```diff
-         const tt = (0, bt.k)();
-         return null !== tt && 0 !== (It.y.playerFlags(tt.api.apiView, 0) & It.Td.DropAhead)
+         const NN = (0, uN.i)();
+         return null !== NN && 0 !== (YN.v.playerFlags(NN.api.apiView, 0) & YN.Td.DropAhead)
```

#### 251. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1672-L1676` → after: `L1672-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1672-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1672-L1676) · [Before (L1672-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1672-L1676)

```diff
-     var Uh = ht(41072),
-       Gh = ht(43409),
-       eh = ht(37603),
-       kh = ht(1631),
-       mh = ht(45473);
+     var He = eN(41105),
+       Fe = eN(43423),
+       fe = eN(37587),
+       re = eN(1666),
+       de = eN(45392);
```

#### 252. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1698` → after: `L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1698) · [Before (L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1698)

```diff
-       const bt = () => (ht = (0, St.l)(ht, tt()), ht);
+       const uN = () => (eN = (0, zN.k)(eN, NN()), eN);
```

#### 253. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1702` → after: `L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1702) · [Before (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1702)

```diff
-           const pt = (0, rt.b)((pt => {
+           const nN = (0, BN.c)((nN => {
```

#### 254. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1707)

```diff
-           const Ut = (0, At.y)((() => {
+           const KN = (0, VN.u)((() => {
```

#### 255. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1719` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1719) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1719)

```diff
-           const tt = rt.c.ids(),
+           const NN = BN.f.ids(),
```

#### 256. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1724-L1726` → after: `L1724-L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1724-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1724-L1726) · [Before (L1724-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1724-L1726)

```diff
-               name: null !== (ht = rt.c.getName(At)) && void 0 !== ht ? ht : null,
-               ranks: null !== (Lt = rt.c.getSetting(At, "ranks")) && void 0 !== Lt ? Lt : fh,
-               cosmetics: null !== (Rt = (0, rt.g)(At)) && void 0 !== Rt ? Rt : null
+               name: null !== (eN = BN.f.getName(VN)) && void 0 !== eN ? eN : null,
+               ranks: null !== (tN = BN.f.getSetting(VN, "ranks")) && void 0 !== tN ? tN : Te,
+               cosmetics: null !== (ON = (0, BN.i)(VN)) && void 0 !== ON ? ON : null
```

#### 257. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1740` → after: `L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1740) · [Before (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1740)

```diff
-           for (const Rt of rt.c.ids()) {
+           for (const ON of BN.f.ids()) {
```

#### 258. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1743-L1745` → after: `L1743-L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1743-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1743-L1745) · [Before (L1743-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1743-L1745)

```diff
-               colour: null !== (pt = rt.c.getSetting(Rt, "colorInLobbyLeaderboard")) && void 0 !== pt ? pt : null,
-               values: null !== (ht = rt.c.getSetting(Rt, "lobbyLeaderboardValues")) && void 0 !== ht ? ht : null,
-               tags: null !== (Lt = rt.c.getSetting(Rt, "lobbyLeaderboardTags")) && void 0 !== Lt ? Lt : null
+               colour: null !== (nN = BN.f.getSetting(ON, "colorInLobbyLeaderboard")) && void 0 !== nN ? nN : null,
+               values: null !== (eN = BN.f.getSetting(ON, "lobbyLeaderboardValues")) && void 0 !== eN ? eN : null,
+               tags: null !== (tN = BN.f.getSetting(ON, "lobbyLeaderboardTags")) && void 0 !== tN ? tN : null
```

#### 259. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1763` → after: `L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1763) · [Before (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1763)

```diff
-           watch: tt => (0, rt.b)((pt => {
+           watch: NN => (0, BN.c)((nN => {
```

#### 260. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1768-L1770` → after: `L1768-L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1768-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1768-L1770) · [Before (L1768-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1768-L1770)

```diff
-                 xL: pt,
-                 HL: Lt,
-                 VL: Rt
+                 nO: nN,
+                 eO: tN,
+                 tO: ON
```

#### 261. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1774-L1775` → after: `L1774-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1774-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1774-L1775) · [Before (L1774-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1774-L1775)

```diff
-                 HL: Lt,
-                 VL: Rt
+                 eO: tN,
+                 tO: ON
```

#### 262. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1781-L1784` → after: `L1781-L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1781-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1781-L1784) · [Before (L1781-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1781-L1784)

```diff
-     var oh = ht(5349),
-       Ih = ht(2169),
-       Qh = ht(1036),
-       Yh = ht(45606);
+     var Ye = eN(5428),
+       ge = eN(2152),
+       Je = eN(1079),
+       ie = eN(45504);
```

#### 263. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1787` → after: `L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1787) · [Before (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1787)

```diff
-     var Mh = ht(37469);
+     var be = eN(37451);
```

#### 264. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1791` → after: `L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1791) · [Before (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1791)

```diff
-         null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.ShopMenuChanged, (0, dt.O)(tt))
+         null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.ShopMenuChanged, (0, yN.Q)(NN))
```

#### 265. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1800` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1800) · [Before (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1800)

```diff
-         null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.ItemBought, {
+         null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.ItemBought, {
```

#### 266. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1803` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1803) · [Before (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1803)

```diff
-           shopVersion: ot.d.get("_shopVersion"),
+           shopVersion: XN.e.get("_shopVersion"),
```

#### 267. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1812` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1812) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1812)

```diff
-         null === (pt = (0, bt.k)()) || void 0 === pt || pt.clientApi.sendMessageToServer(Mh.e, {
+         null === (nN = (0, uN.i)()) || void 0 === nN || nN.clientApi.sendMessageToServer(be.c, {
```

#### 268. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1818-L1819` → after: `L1818-L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1818-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1818-L1819) · [Before (L1818-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1818-L1819)

```diff
-     var lh = ht(7160);
-     const Xh = Ip.w.LookFrozen | Ip.w.ClicksSuppressed;
+     var ce = eN(7235);
+     const oe = Xn.v.LookFrozen | Xn.v.ClicksSuppressed;
```

#### 269. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1823-L1826` → after: `L1823-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1823-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1823-L1826) · [Before (L1823-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1823-L1826)

```diff
-       null !== (ht = (0, bt.k)()) && void 0 !== ht && ht.send(tt, pt) || console.warn(`[bloxd-wasm-client] message ${tt} not sent: no live game or the core's command ring is full`)
-     }(0, ft.m)(st.hb, (tt => {
-       const pt = (0, Wt.h)(st.hb, tt);
-       void 0 !== pt && et.m.bm("setDiscordReportKey", pt)
+       null !== (eN = (0, uN.i)()) && void 0 !== eN && eN.send(NN, nN) || console.warn(`[bloxd-wasm-client] message ${NN} not sent: no live game or the core's command ring is full`)
+     }(0, jN.l)(oN.gb, (NN => {
+       const nN = (0, CN.e)(oN.gb, NN);
+       void 0 !== nN && FN.k.dr("setDiscordReportKey", nN)
```

#### 270. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1830-L1831` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1830-L1831) · [Before (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1830-L1831)

```diff
-         sh(dt.c.IgnoreUser, (0, dt.x)({
-           ek: tt
+         ye(yN.c.IgnoreUser, (0, yN.B)({
+           Ff: NN
```

#### 271. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1842-L1844` → after: `L1842-L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1842-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1842-L1844) · [Before (L1842-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1842-L1844)

```diff
-         sh(dt.c.UserReport, (0, dt.ab)({
-           vk: pt,
-           Zk: ht,
+         ye(yN.c.UserReport, (0, yN.mb)({
+           Qf: nN,
+           lf: eN,
```

#### 272. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1846-L1847` → after: `L1846-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1846-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1846-L1847) · [Before (L1846-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1846-L1847)

```diff
-           pk: At,
-           yk: Lt
+           nf: VN,
+           af: tN
```

#### 273. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1856-L1858` → after: `L1856-L1858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1856-L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1856-L1858) · [Before (L1856-L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1856-L1858)

```diff
-         sh(dt.c.UserReport, (0, dt.ab)({
-           vk: "",
-           Zk: pt,
+         ye(yN.c.UserReport, (0, yN.mb)({
+           Qf: "",
+           lf: nN,
```

#### 274. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1860-L1861` → after: `L1860-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1860-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1860-L1861) · [Before (L1860-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1860-L1861)

```diff
-           pk: Lt,
-           yk: []
+           nf: tN,
+           af: []
```

#### 275. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1865` → after: `L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1865) · [Before (L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1865)

```diff
-         sh(dt.c.ReqDiscordReportKey, (0, dt.J)(tt))
+         ye(yN.c.ReqDiscordReportKey, (0, yN.L)(NN))
```

#### 276. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1873` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1873) · [Before (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1873)

```diff
-         "customGame" === pt ? sh(dt.c.CustomGameReport, (0, dt.p)({
+         "customGame" === nN ? ye(yN.c.CustomGameReport, (0, yN.w)({
```

#### 277. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1875-L1876` → after: `L1875-L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1875-L1876) · [Before (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1875-L1876)

```diff
-           pk: Lt
-         })) : sh(dt.c.LobbyReport, (0, dt.y)({
+           nf: tN
+         })) : ye(yN.c.LobbyReport, (0, yN.D)({
```

#### 278. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1878` → after: `L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1878) · [Before (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1878)

```diff
-           pk: Lt
+           nf: tN
```

#### 279. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1882` → after: `L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1882) · [Before (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1882)

```diff
-         sh(dt.c.UpdateMyCosmetic, (0, dt.$)(tt))
+         ye(yN.c.UpdateMyCosmetic, (0, yN.ib)(NN))
```

#### 280. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1885` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1885) · [Before (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1885)

```diff
-         !tt || Yp ? (0, lh.h)(Xh, tt ? Xh : 0) : et.m.bm("requestEmoteWheelHoldRelease")
+         !NN || gn ? (0, ce.h)(oe, NN ? oe : 0) : FN.k.dr("requestEmoteWheelHoldRelease")
```

#### 281. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1888-L1890` → after: `L1888-L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1888-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1888-L1890) · [Before (L1888-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1888-L1890)

```diff
-     var Wh = ht(45686),
-       uh = ht(11932),
-       Ph = ht(44207);
+     var Me = eN(45599),
+       De = eN(12141),
+       pe = eN(44186);
```

#### 282. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1900` → after: `L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1900) · [Before (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1900)

```diff
-           const Lt = (0, bt.k)();
+           const tN = (0, uN.i)();
```

#### 283. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1908` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1908) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1908)

```diff
-           return (0, Ph.d)(((tt, pt, ht) => (Gt = At.getBlockId(tt, pt, ht), 0 !== Gt)), Rt.cameraPosition, (0, Ph.f)((tt => It.y.viewProj(Ut.apiView, 0, tt)), pt, ht, gh), Ph.c, Fh, nh) ? {
+           return (0, pe.h)(((NN, nN, eN) => (HN = VN.getBlockId(NN, nN, eN), 0 !== HN)), ON.cameraPosition, (0, pe.i)((NN => YN.v.viewProj(KN.apiView, 0, NN)), nN, eN, ve), pe.d, Ie, Se) ? {
```

#### 284. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1911` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1911) · [Before (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1911)

```diff
-             name: (0, uh.d)(Gt)
+             name: (0, De.h)(HN)
```

#### 285. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1918` → after: `L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1918) · [Before (L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1918)

```diff
-           null === (pt = (0, bt.k)()) || void 0 === pt || pt.setBlockHighlight(tt)
+           null === (nN = (0, uN.i)()) || void 0 === nN || nN.setBlockHighlight(NN)
```

#### 286. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1921-L1926` → after: `L1921-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1921-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1921-L1926) · [Before (L1921-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1921-L1926)

```diff
-     var yh = ht(2403),
-       Nh = ht(40380),
-       wh = ht(45593),
-       xh = ht(45692),
-       Hh = ht(2516),
-       Vh = ht(886);
+     var Qe = eN(2442),
+       le = eN(40406),
+       xe = eN(45492),
+       ae = eN(45607),
+       Pe = eN(2581),
+       Ee = eN(906);
```

#### 287. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1949` → after: `L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1949) · [Before (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1949)

```diff
-       return Jh && (0, Nh.e)()
+       return Nt && (0, le.h)()
```

#### 288. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1957` → after: `L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1957) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1957)

```diff
-           if (null !== ht) GL(null !== (pt = ht.icon) && void 0 !== pt ? pt : ht.name, ch)
+           if (null !== eN) Ft(null !== (nN = eN.icon) && void 0 !== nN ? nN : eN.name, me)
```

#### 289. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1959` → after: `L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1959) · [Before (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1959)

```diff
-         for (const tt of [...It.S, ...Sh]) GL(tt, zh);
+         for (const NN of [...YN.I, ...Ae]) Ft(NN, We);
```

#### 290. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1976` → after: `L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1976) · [Before (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1976)

```diff
-       !pL || tL || null !== AL || 0 === LL.length || RL >= Eh || (AL = (0, Vh.e)((() => {
+       !et || nt || null !== ut || 0 === Ot.length || Vt >= qe || (ut = (0, Ee.b)((() => {
```

#### 291. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1981-L1982` → after: `L1981-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1981-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1981-L1982) · [Before (L1981-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1981-L1982)

```diff
-           if (await (0, Nh.i)(), !pL) return void pt.asked.delete(tt);
-           if (!(0, Nh.e)()) return void(tL = !0);
+           if (await (0, le.j)(), !et) return void nN.asked.delete(NN);
+           if (!(0, le.h)()) return void(nt = !0);
```

#### 292. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1984` → after: `L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1984) · [Before (L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1984)

```diff
-             bt = null !== (ht = null === (Rt = document.querySelector(pt.icon)) || void 0 === Rt ? void 0 : Rt.getBoundingClientRect().width) && void 0 !== ht ? ht : 0,
+             uN = null !== (eN = null === (ON = document.querySelector(nN.icon)) || void 0 === ON ? void 0 : ON.getBoundingClientRect().width) && void 0 !== eN ? eN : 0,
```

#### 293. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1986` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1986) · [Before (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1986)

```diff
-             Gt = Math.round((bt > 0 ? bt : pt.fallbackRem * Ut) * At);
+             HN = Math.round((uN > 0 ? uN : nN.fallbackRem * KN) * VN);
```

#### 294. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1991` → after: `L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L1991) · [Before (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L1991)

```diff
-               lineWidth: (0, Hh.e)(At)
+               lineWidth: (0, Pe.c)(VN)
```

#### 295. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2003-L2007` → after: `L2003-L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2003-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2003-L2007) · [Before (L2003-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2003-L2007)

```diff
-     var mL = ht(6395),
-       TL = ht(6362),
-       OL = ht(45701),
-       rL = ht(5678),
-       fL = ht(5683);
+     var dt = eN(6452),
+       Lt = eN(6426),
+       Bt = eN(45611),
+       jt = eN(5750),
+       Tt = eN(5759);
```

#### 296. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2012-L2013` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2012-L2013) · [Before (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2012-L2013)

```diff
-       const pt = tt.startsWith(fL.f),
-         [ht, Lt = ht, Rt = ht] = (pt ? tt.slice(fL.f.length) : tt).split(fL.d);
+       const nN = NN.startsWith(Tt.n),
+         [eN, tN = eN, ON = eN] = (nN ? NN.slice(Tt.n.length) : NN).split(Tt.j);
```

#### 297. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2023` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2023) · [Before (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2023)

```diff
-       const pt = null === KL ? void 0 : (0, rL.c)(tt),
+       const nN = null === ht ? void 0 : (0, jt.d)(NN),
```

#### 298. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2027-L2031` → after: `L2027-L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2027-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2027-L2031) · [Before (L2027-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2027-L2031)

```diff
-     var IL = ht(5675),
-       QL = ht(6355),
-       YL = ht(6391),
-       BL = ht(39905),
-       DL = ht(39926);
+     var gt = eN(5746),
+       Jt = eN(6415),
+       it = eN(6447),
+       wt = eN(39889),
+       Zt = eN(39911);
```

#### 299. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2041-L2043` → after: `L2041-L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2041-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2041-L2043) · [Before (L2041-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2041-L2043)

```diff
-       return dL || (dL = !0, (0, YL.l)().then((tt => {
-         tt && (0, yh.b)()
-       }))), lL ??= Promise.all([(0, IL.f)(), (iL ??= ht.e(1).then((() => ht(68395))).then((tt => {
+       return Ct || (Ct = !0, (0, it.m)().then((NN => {
+         NN && (0, Qe.e)()
+       }))), ct ??= Promise.all([(0, gt.e)(), (Rt ??= eN.e(1).then((() => eN(68484))).then((NN => {
```

#### 300. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2050-L2051` → after: `L2050-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2050-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2050-L2051) · [Before (L2050-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2050-L2051)

```diff
-           codes: (0, fL.q)(pt, Lt + 1),
-           pool: ht.split(fL.m).map(qL)
+           codes: (0, Tt.E)(nN, tN + 1),
+           pool: eN.split(Tt.w).map(Xt)
```

#### 301. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2055` → after: `L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2055) · [Before (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2055)

```diff
-       })), iL), (0, DL.g)(), ht.e(251).then((() => ht(37457)))]).then((tt => {
+       })), Rt), (0, Zt.g)(), eN.e(251).then((() => eN(37438)))]).then((NN => {
```

#### 302. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2057` → after: `L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2057) · [Before (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2057)

```diff
-         pt.followBundledTextures(), CL = pt, jL = ht, (0, yh.b)()
+         nN.followBundledTextures(), Gt = nN, st = eN, (0, Qe.e)()
```

#### 303. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2065` → after: `L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2065) · [Before (L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2065)

```diff
-       return null !== (pt = null === (ht = (0, BL.j)()) || void 0 === ht ? void 0 : ht.textureUrl(tt)) && void 0 !== pt ? pt : CL.itemSpriteUrl(tt)
+       return null !== (nN = null === (eN = (0, wt.j)()) || void 0 === eN ? void 0 : eN.textureUrl(NN)) && void 0 !== nN ? nN : Gt.itemSpriteUrl(NN)
```

#### 304. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2070` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2070) · [Before (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2070)

```diff
-       return null !== (pt = null === (ht = (0, BL.j)()) || void 0 === ht ? void 0 : ht.textureUrl(tt)) && void 0 !== pt ? pt : CL.blockTextureUrl(tt)
+       return null !== (nN = null === (eN = (0, wt.j)()) || void 0 === eN ? void 0 : eN.textureUrl(NN)) && void 0 !== nN ? nN : Gt.blockTextureUrl(NN)
```

#### 305. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2075` → after: `L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2075) · [Before (L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2075)

```diff
-       return null !== (pt = (0, IL.b)(tt)) && void 0 !== pt ? pt : tt
+       return null !== (nN = (0, gt.c)(NN)) && void 0 !== nN ? nN : NN
```

#### 306. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2080` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2080) · [Before (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2080)

```diff
-       return null !== (ht = null !== (Lt = null !== (Rt = PL(tt)) && void 0 !== Rt ? Rt : null === pt || void 0 === pt ? void 0 : pt.rotated[tt]) && void 0 !== Lt ? Lt : null === pt || void 0 === pt ? void 0 : pt.animated[tt]) && void 0 !== ht ? ht : CL.notFoundUrl()
+       return null !== (eN = null !== (tN = null !== (ON = pt(NN)) && void 0 !== ON ? ON : null === nN || void 0 === nN ? void 0 : nN.rotated[NN]) && void 0 !== tN ? tN : null === nN || void 0 === nN ? void 0 : nN.animated[NN]) && void 0 !== eN ? eN : Gt.notFoundUrl()
```

#### 307. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2084` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2084) · [Before (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2084)

```diff
-       return void 0 !== (0, rL.c)(tt) ? tt : /^[1-9][0-9]*$/.test(tt) ? (0, rL.d)(Number(tt)) : void 0
+       return void 0 !== (0, jt.d)(NN) ? NN : /^[1-9][0-9]*$/.test(NN) ? (0, jt.h)(Number(NN)) : void 0
```

#### 308. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2091-L2092` → after: `L2091-L2092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2091-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2091-L2092) · [Before (L2091-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2091-L2092)

```diff
-         const pt = (0, IL.b)(tt.slice(5));
-         return null !== (ht = void 0 === pt ? null : uL(pt)) && void 0 !== ht ? ht : CL.notFoundUrl()
+         const nN = (0, gt.c)(NN.slice(5));
+         return null !== (eN = void 0 === nN ? null : Dt(nN)) && void 0 !== eN ? eN : Gt.notFoundUrl()
```

#### 309. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2094` → after: `L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2094) · [Before (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2094)

```diff
-       return null !== (pt = CL.particleUrl(tt)) && void 0 !== pt ? pt : CL.notFoundUrl()
+       return null !== (nN = Gt.particleUrl(NN)) && void 0 !== nN ? nN : Gt.notFoundUrl()
```

#### 310. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2098` → after: `L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2098) · [Before (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2098)

```diff
-       return "StairsBlock" === tt ? tt : pt ? "SlabBlock" : "CubeBlock"
+       return "StairsBlock" === NN ? NN : nN ? "SlabBlock" : "CubeBlock"
```

#### 311. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2109` → after: `L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2109) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2109)

```diff
-           const bt = null !== (pt = nL(Lt)) && void 0 !== pt ? pt : Lt,
+           const uN = null !== (nN = St(tN)) && void 0 !== nN ? nN : tN,
```

#### 312. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2113` → after: `L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2113) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2113)

```diff
-             et = (0, rL.c)(bt),
+             FN = (0, jt.d)(uN),
```

#### 313. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2117)

```diff
-             Tt = mt ? await (XL ??= ht.e(268).then((() => ht(37657))).then((tt => (sL && (sL = !1, (0, yh.b)()), {
+             dN = rN ? await (ot ??= eN.e(268).then((() => eN(37637))).then((NN => (yt && (yt = !1, (0, Qe.e)()), {
```

#### 314. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2128-L2130` → after: `L2128-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2128-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2128-L2130) · [Before (L2128-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2128-L2130)

```diff
-             rt = (0, BL.g)(),
-             ft = 0 === rt ? bt : `${bt}#${rt}`;
-           return (await (0, QL.e)()).drawBlockIconUrl(ft, Rt, At, (() => Ot))
+             BN = (0, wt.h)(),
+             jN = 0 === BN ? uN : `${uN}#${BN}`;
+           return (await (0, Jt.b)()).drawBlockIconUrl(jN, ON, VN, (() => LN))
```

#### 315. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2137` → after: `L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2137) · [Before (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2137)

```diff
-           if ((0, TL.j)(tt)) return {
+           if ((0, Lt.k)(NN)) return {
```

#### 316. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2139` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2139) · [Before (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2139)

```diff
-             url: null !== (ht = null !== (Rt = null === (At = (0, BL.j)()) || void 0 === At ? void 0 : At.textureUrl(tt)) && void 0 !== Rt ? Rt : CL.ingameIconUrl(tt)) && void 0 !== ht ? ht : CL.notFoundUrl()
+             url: null !== (eN = null !== (ON = null === (VN = (0, wt.j)()) || void 0 === VN ? void 0 : VN.textureUrl(NN)) && void 0 !== ON ? ON : Gt.ingameIconUrl(NN)) && void 0 !== eN ? eN : Gt.notFoundUrl()
```

#### 317. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2141` → after: `L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2141) · [Before (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2141)

```diff
-           if (tt.startsWith(TL.c)) return {
+           if (NN.startsWith(Lt.e)) return {
```

#### 318. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2143` → after: `L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2143) · [Before (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2143)

```diff
-             url: vL(tt.slice(TL.c.length))
+             url: kt(NN.slice(Lt.e.length))
```

#### 319. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2145-L2147` → after: `L2145-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2145-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2145-L2147) · [Before (L2145-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2145-L2147)

```diff
-           if (0 === (0, rL.h)()) return (0, OL.b)(), Lt.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(tt);
-           const bt = null !== (pt = nL(tt)) && void 0 !== pt ? pt : tt,
-             Ut = (0, rL.c)(bt),
+           if (0 === (0, jt.i)()) return (0, Bt.b)(), tN.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(NN);
+           const uN = null !== (nN = St(NN)) && void 0 !== nN ? nN : NN,
+             KN = (0, jt.d)(uN),
```

#### 320. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2154` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2154) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2154)

```diff
-             return null !== (pt = uL(gL(tt))) && void 0 !== pt ? pt : CL.notFoundUrl()
+             return null !== (nN = Dt(vt(NN))) && void 0 !== nN ? nN : Gt.notFoundUrl()
```

#### 321. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2156` → after: `L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2156) · [Before (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2156)

```diff
-           if ((0, YL.k)(bt) && ! function(tt) {
+           if ((0, it.i)(uN) && ! function(NN) {
```

#### 322. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2158` → after: `L2158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2158) · [Before (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2158)

```diff
-               return null !== pt && (null !== pt.textureUrl(gL(tt)) || (0, YL.c)(tt).some((tt => null !== pt.modelUrl(tt))))
+               return null !== nN && (null !== nN.textureUrl(vt(NN)) || (0, it.e)(NN).some((NN => null !== nN.modelUrl(NN))))
```

#### 323. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2162` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2162) · [Before (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2162)

```diff
-             drawn: (0, YL.i)(bt)
+             drawn: (0, it.h)(uN)
```

#### 324. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2168` → after: `L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2168) · [Before (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2168)

```diff
-           if (void 0 !== Ut && "GrayscaleArmour" === jL.itemTypeOf(Ut) || Object.hasOwn(mL.e, bt)) {
+           if (void 0 !== KN && "GrayscaleArmour" === st.itemTypeOf(KN) || Object.hasOwn(dt.d, uN)) {
```

#### 325. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2170` → after: `L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2170) · [Before (L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2170)

```diff
-             const pt = null !== (kt = (0, mL.h)(tt)) && void 0 !== kt ? kt : (0, mL.h)(bt);
+             const nN = null !== (fN = (0, dt.h)(NN)) && void 0 !== fN ? fN : (0, dt.h)(uN);
```

#### 326. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2183` → after: `L2183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2183) · [Before (L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2183)

```diff
-           return void 0 !== nL(tt) || (0, TL.j)(tt) || tt.startsWith(TL.c)
+           return void 0 !== St(NN) || (0, Lt.k)(NN) || NN.startsWith(Lt.e)
```

#### 327. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2201-L2202` → after: `L2201-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2201-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2201-L2202) · [Before (L2201-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2201-L2202)

```diff
-           jB: wh.c,
-           drawCallStats: xh.h,
+           LJ: xe.f,
+           drawCallStats: ae.j,
```

#### 328. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2205` → after: `L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2205) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2205)

```diff
-       }), (0, yh.b)(), WL(), (0, dp.isWebKit)() || (0, Nh.i)(), Jh || (Jh = !0, et.m.subscribe("gameJoined", (() => {
+       }), (0, Qe.e)(), Mt(), (0, Cn.isWebKit)() || (0, le.j)(), Nt || (Nt = !0, FN.k.subscribe("gameJoined", (() => {
```

#### 329. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2213` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2213) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2213)

```diff
-       })), et.m.subscribe("gamePlayable", (() => {
+       })), FN.k.subscribe("gamePlayable", (() => {
```

#### 330. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2219-L2220` → after: `L2219-L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2219-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2219-L2220) · [Before (L2219-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2219-L2220)

```diff
-     var xL = ht(709),
-       HL = ht(44212);
+     var Pt = eN(738),
+       Et = eN(44191);
```

#### 331. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2233` → after: `L2233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2233) · [Before (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2233)

```diff
-           return null !== tt && void 0 !== tt && tt.every(Number.isFinite) ? tt : null
+           return null !== NN && void 0 !== NN && NN.every(Number.isFinite) ? NN : null
```

#### 332. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2235` → after: `L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2235) · [Before (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2235)

```diff
-         chunkBlocks: tt => ht.isLoaded(tt[0], tt[1], tt[2]) ? (tt, pt, Lt) => ht.Vk(tt, pt, Lt) : null,
+         chunkBlocks: NN => eN.isLoaded(NN[0], NN[1], NN[2]) ? (NN, nN, tN) => eN.zf(NN, nN, tN) : null,
```

#### 333. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2251` → after: `L2251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2251) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2251)

```diff
-             if (null === At || pt.isLocal(bt) || Ut >>> It.e !== It.v.Lifeform) continue;
+             if (null === VN || nN.isLocal(uN) || KN >>> YN.c !== YN.r.Lifeform) continue;
```

#### 334. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2253` → after: `L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2253) · [Before (L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2253)

```diff
-               et = xL.h[Ut & It.h];
+               FN = Pt.l[KN & YN.g];
```

#### 335. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2256` → after: `L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2256) · [Before (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2256)

```diff
-               name: null !== (Lt = tt.clientApi.getEntityName(At)) && void 0 !== Lt ? Lt : null,
+               name: null !== (tN = NN.clientApi.getEntityName(VN)) && void 0 !== tN ? tN : null,
```

#### 336. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2264` → after: `L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2264) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2264)

```diff
-           for (let ht = 0; ht < pt.idStr.length; ht++) null !== pt.idStr[ht] && pt.kinds[ht] >>> It.e === It.v.Item && tt++;
+           for (let eN = 0; eN < nN.idStr.length; eN++) null !== nN.idStr[eN] && nN.kinds[eN] >>> YN.c === YN.r.Item && NN++;
```

#### 337. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2270-L2271` → after: `L2270-L2271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2270-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2270-L2271) · [Before (L2270-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2270-L2271)

```diff
-         worldCodeAiChunk: tt => Promise.resolve((0, HL.c)(VL((0, bt.k)()), tt)),
-         worldCodeAiGameState: () => Promise.resolve((0, HL.d)(VL((0, bt.k)())))
+         worldCodeAiChunk: NN => Promise.resolve((0, Et.d)(mt((0, uN.i)()), NN)),
+         worldCodeAiGameState: () => Promise.resolve((0, Et.g)(mt((0, uN.i)())))
```

#### 338. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2280) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2280)

```diff
-             return null !== (pt = null === (ht = tt.runtime()) || void 0 === ht ? void 0 : ht.currentViewer) && void 0 !== pt ? pt : null
+             return null !== (nN = null === (eN = NN.runtime()) || void 0 === eN ? void 0 : eN.currentViewer) && void 0 !== nN ? nN : null
```

#### 339. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2302` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2302) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2302)

```diff
-             pt && ht && pt.seek(Math.max(0, Math.min(ht.totalTicks - 1, ht.Pm + tt * mt.xd)))
+             nN && eN && nN.seek(Math.max(0, Math.min(eN.totalTicks - 1, eN.kr + NN * rN.Jd)))
```

#### 340. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2308-L2309` → after: `L2308-L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2308-L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2308-L2309) · [Before (L2308-L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2308-L2309)

```diff
-                 ht = null !== (tt = null === pt || void 0 === pt ? void 0 : pt.view) && void 0 !== tt ? tt : null;
-               return null === pt || null === ht || ht.state === mt.nd.None ? (Ut = null, null) : (Ut = (0, St.l)(Ut, {
+                 eN = null !== (NN = null === nN || void 0 === nN ? void 0 : nN.view) && void 0 !== NN ? NN : null;
+               return null === nN || null === eN || eN.state === rN.vd.None ? (KN = null, null) : (KN = (0, zN.k)(KN, {
```

#### 341. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2311` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2311) · [Before (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2311)

```diff
-                 Pm: ht.Pm,
+                 kr: eN.kr,
```

#### 342. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2313-L2314` → after: `L2313-L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2313-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2313-L2314) · [Before (L2313-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2313-L2314)

```diff
-                 Ri: mt.xd,
-                 playing: ht.state === mt.nd.Playing,
+                 qT: rN.Jd,
+                 playing: eN.state === rN.vd.Playing,
```

#### 343. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2323-L2324` → after: `L2323-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2323-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2323-L2324) · [Before (L2323-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2323-L2324)

```diff
-                 ht = null !== (tt = null === pt || void 0 === pt ? void 0 : pt.view) && void 0 !== tt ? tt : null;
-               return null === pt || null === ht || ht.state === mt.nd.None ? (Gt = null, null) : (Gt = (0, St.l)(Gt, {
+                 eN = null !== (NN = null === nN || void 0 === nN ? void 0 : nN.view) && void 0 !== NN ? NN : null;
+               return null === nN || null === eN || eN.state === rN.vd.None ? (HN = null, null) : (HN = (0, zN.k)(HN, {
```

#### 344. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2334` → after: `L2334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2334) · [Before (L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2334)

```diff
-               return null !== (pt = null === (ht = tt.runtime()) || void 0 === ht ? void 0 : ht.recorder.current) && void 0 !== pt ? pt : mh.c.states.replayRecorder.current()
+               return null !== (nN = null === (eN = NN.runtime()) || void 0 === eN ? void 0 : eN.recorder.current) && void 0 !== nN ? nN : de.e.states.replayRecorder.current()
```

#### 345. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2338` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2338) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2338)

```diff
-               watch: tt => (0, et.o)("replayViewer|videoExportChanged", (() => {
+               watch: NN => (0, FN.l)("replayViewer|videoExportChanged", (() => {
```

#### 346. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2352) · [Before (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2352)

```diff
-             !0 === (null === (Lt = bt()) || void 0 === Lt ? void 0 : Lt.isOpen) && Promise.all([ht.e(127), ht.e(88)]).then((() => ht(68388))).then((ht => {
+             !0 === (null === (tN = uN()) || void 0 === tN ? void 0 : tN.isOpen) && Promise.all([eN.e(127), eN.e(88)]).then((() => eN(68474))).then((eN => {
```

#### 347. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2360` → after: `L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2360) · [Before (L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2360)

```diff
-                   return null !== (pt = null === (ht = tt.canvas) || void 0 === ht ? void 0 : ht.call(tt)) && void 0 !== pt ? pt : null
+                   return null !== (nN = null === (eN = NN.canvas) || void 0 === eN ? void 0 : eN.call(NN)) && void 0 !== nN ? nN : null
```

#### 348. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2387) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2387)

```diff
-                   null !== pt && void 0 !== pt && pt.view && pt.setSpeed((0, Uh.h)(pt.view.speed, "replaySpeedUp" === tt ? "up" : "down"));
+                   null !== nN && void 0 !== nN && nN.view && nN.setSpeed((0, He.j)(nN.view.speed, "replaySpeedUp" === NN ? "up" : "down"));
```

#### 349. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2400` → after: `L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2400) · [Before (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2400)

```diff
-                 Pm: ht,
+                 kr: eN,
```

#### 350. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2445` → after: `L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2445) · [Before (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2445)

```diff
-                 Promise.resolve().then((() => ht(5186))).then((pt => {
+                 Promise.resolve().then((() => eN(5279))).then((nN => {
```

#### 351. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2476` → after: `L2476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2476) · [Before (L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2476)

```diff
-               (0, ip.e)(pt) && (null === (ht = tt.runtime()) || void 0 === ht || ht.recorder.viewerShown(pt))
+               (0, Tn.g)(nN) && (null === (eN = NN.runtime()) || void 0 === eN || eN.recorder.viewerShown(nN))
```

#### 352. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2482` → after: `L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2482) · [Before (L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2482)

```diff
-                 XA: Rt,
+                 pV: ON,
```

#### 353. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2484` → after: `L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2484) · [Before (L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2484)

```diff
-                 sA: bt
+                 vV: uN
```

#### 354. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2512` → after: `L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2512) · [Before (L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2512)

```diff
-               Lt = null !== (pt = null === ht || void 0 === ht ? void 0 : ht.view) && void 0 !== pt ? pt : null;
+               tN = null !== (nN = null === eN || void 0 === eN ? void 0 : eN.view) && void 0 !== nN ? nN : null;
```

#### 355. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2515` → after: `L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2515) · [Before (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2515)

```diff
-             })(tt) : Oh.has(tt) ? qt.replayAction(tt) : "replayPlayPause" === tt ? ht && Lt && Lt.state !== mt.nd.None && qt.setReplayPlaying(Lt.state !== mt.nd.Playing) : "replayChangeCameraMode" === tt ? null === ht || void 0 === ht || ht.cycleCameraMode() : "replayExit" === tt … [truncated]
+             })(NN) : Be.has(NN) ? RN.replayAction(NN) : "replayPlayPause" === NN ? eN && tN && tN.state !== rN.vd.None && RN.setReplayPlaying(tN.state !== rN.vd.Playing) : "replayChangeCameraMode" === NN ? null === eN || void 0 === eN || eN.cycleCameraMode() : "replayExit" === NN … [truncated]
```

#### 356. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2525` → after: `L2525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2525) · [Before (L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2525)

```diff
-               return !0 !== (null === (pt = bt()) || void 0 === pt ? void 0 : pt.isOpen) ? null : null !== (ht = null === (Lt = tt.cameraView) || void 0 === Lt ? void 0 : Lt.call(tt)) && void 0 !== ht ? ht : null
+               return !0 !== (null === (nN = uN()) || void 0 === nN ? void 0 : nN.isOpen) ? null : null !== (eN = null === (tN = NN.cameraView) || void 0 === tN ? void 0 : tN.call(NN)) && void 0 !== eN ? eN : null
```

#### 357. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2536` → after: `L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2536) · [Before (L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2536)

```diff
-               ht !== It && (It = ht, et.m.bm("connectedGameChanged")), pt.fire()
+               eN !== YN && (YN = eN, FN.k.dr("connectedGameChanged")), nN.fire()
```

#### 358. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2545-L2546` → after: `L2545-L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2545-L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2545-L2546) · [Before (L2545-L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2545-L2546)

```diff
-                   return void((0, ip.b)() || qt.saveClip())
-               }(0, Gh.b)() || ("replayViewerOpen" !== tt ? tt.startsWith("replay") && ((0, ip.b)() || !0 === (null === (pt = bt()) || void 0 === pt ? void 0 : pt.inPlayback)) && ot(tt) : Kt("toggle"))
+                   return void((0, Tn.c)() || RN.saveClip())
+               }(0, Fe.b)() || ("replayViewerOpen" !== NN ? NN.startsWith("replay") && ((0, Tn.c)() || !0 === (null === (nN = uN()) || void 0 === nN ? void 0 : nN.inPlayback)) && XN(NN) : TN("toggle"))
```

#### 359. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2551` → after: `L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2551) · [Before (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2551)

```diff
-         runtime: Rt.m,
+         runtime: ON.h,
```

#### 360. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2554` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2554) · [Before (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2554)

```diff
-           const pt = null === (tt = (0, bt.k)()) || void 0 === tt ? void 0 : tt.renderFrame;
+           const nN = null === (NN = (0, uN.i)()) || void 0 === NN ? void 0 : NN.renderFrame;
```

#### 361. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2564` → after: `L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2564) · [Before (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2564)

```diff
-           return null !== (tt = null === (pt = (ht = (0, At.K)()).canvas) || void 0 === pt ? void 0 : pt.call(ht)) && void 0 !== tt ? tt : null
+           return null !== (NN = null === (nN = (eN = (0, VN.K)()).canvas) || void 0 === nN ? void 0 : nN.call(eN)) && void 0 !== NN ? NN : null
```

#### 362. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2566` → after: `L2566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2566) · [Before (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2566)

```diff
-         freecam: Rt.k
+         freecam: ON.g
```

#### 363. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2571` → after: `L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2571) · [Before (L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2571)

```diff
-           ...rp.i,
+           ...Ln.m,
```

#### 364. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2579-L2581` → after: `L2579-L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2579-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2579-L2581) · [Before (L2579-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2579-L2581)

```diff
-           ...rp.d,
-           ...Ct.d,
-           ...Wh.g,
+           ...Ln.e,
+           ...bN.c,
+           ...Me.f,
```

#### 365. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2584` → after: `L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2584) · [Before (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2584)

```diff
-           ...Mt.j
+           ...ZN.h
```

#### 366. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2590` → after: `L2590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2590) · [Before (L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2590)

```diff
-           ...rp.c,
+           ...Ln.b,
```

#### 367. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2593` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2593) · [Before (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2593)

```diff
-           ...Mt.h,
+           ...ZN.e,
```

#### 368. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2602` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2602) · [Before (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2602)

```diff
-           ...rp.e,
+           ...Ln.i,
```

#### 369. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2608` → after: `L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2608) · [Before (L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2608)

```diff
-           ...Wh.k,
+           ...Me.h,
```

#### 370. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2618-L2620` → after: `L2618-L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2618-L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2618-L2620) · [Before (L2618-L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2618-L2620)

```diff
-       (0, Ut.f)(ft.q), (0, Rt.n)(zL.feed), (0, Ct.f)(), ph || (ph = !0, (0, ft.m)(st.k, (tt => {
-         const pt = (0, Wt.h)(st.k, tt);
-         "string" === typeof pt && Promise.resolve().then((() => ht(4813))).then((tt => {
+       (0, KN.f)(jN.p), (0, ON.j)(zt.feed), (0, bN.d)(), ee || (ee = !0, (0, jN.l)(oN.n, (NN => {
+         const nN = (0, CN.e)(oN.n, NN);
+         "string" === typeof nN && Promise.resolve().then((() => eN(4902))).then((NN => {
```

#### 371. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2626-L2631` → after: `L2626-L2631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2626-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2626-L2631) · [Before (L2626-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2626-L2631)

```diff
-       })), (0, ft.m)(st.ab, (tt => {
-         const pt = (0, Wt.h)(st.ab, tt);
-         "number" === typeof pt && et.m.bm("serverUpdating", Date.now() + pt, !0)
-       })), (0, ft.m)(st.G, (tt => {
-         const pt = (0, Wt.h)(st.G, tt);
-         if ((0, Wt.e)(pt)) {
+       })), (0, jN.l)(oN.cb, (NN => {
+         const nN = (0, CN.e)(oN.cb, NN);
+         "number" === typeof nN && FN.k.dr("serverUpdating", Date.now() + nN, !0)
+       })), (0, jN.l)(oN.G, (NN => {
+         const nN = (0, CN.e)(oN.G, NN);
+         if ((0, CN.c)(nN)) {
```

#### 372. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2633-L2634` → after: `L2633-L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2633-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2633-L2634) · [Before (L2633-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2633-L2634)

```diff
-             ct: tt,
-             zt: ht
+             QN: NN,
+             lN: eN
```

#### 373. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2636-L2638` → after: `L2636-L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2636-L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2636-L2638) · [Before (L2636-L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2636-L2638)

```diff
-           (0, Sp.b)({
-             ct: "string" === typeof tt ? tt : null,
-             zt: "string" === typeof ht ? ht : null
+           (0, An.c)({
+             QN: "string" === typeof NN ? NN : null,
+             lN: "string" === typeof eN ? eN : null
```

#### 374. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2641-L2649` → after: `L2641-L2649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2641-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2641-L2649) · [Before (L2641-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2641-L2649)

```diff
-       })), (0, ft.m)(kt.wc.NewUiRequest, (tt => {
-         const pt = (0, Wt.j)(tt);
-         (0, Wt.e)(pt) && "number" === typeof pt.id && (0, Wt.e)(pt.clientParameters) && (0, Jp.d)(pt.id, pt.clientParameters)
-       })), (0, ft.m)(st.T, (tt => {
-         const pt = (0, Wt.h)(st.T, tt);
-         "number" === typeof pt && (0, Jp.e)(pt)
-       })), (0, ft.i)(Jp.b), (0, ft.m)(kt.wc.UiRequestPopup, (tt => {
-         const pt = (0, Wt.j)(tt);
-         if ((0, Wt.e)(pt) && "number" === typeof pt.id && ("string" === typeof pt.text || (0, Wt.e)(pt.text) && "string" === typeof pt.text.translationKey)) {
+       })), (0, jN.l)(fN.uc.NewUiRequest, (NN => {
+         const nN = (0, CN.g)(NN);
+         (0, CN.c)(nN) && "number" === typeof nN.id && (0, CN.c)(nN.clientParameters) && (0, Ne.h)(nN.id, nN.clientParameters)
+       })), (0, jN.l)(oN.V, (NN => {
+         const nN = (0, CN.e)(oN.V, NN);
+         "number" === typeof nN && (0, Ne.i)(nN)
+       })), (0, jN.h)(Ne.e), (0, jN.l)(fN.uc.UiRequestPopup, (NN => {
+         const nN = (0, CN.g)(NN);
+         if ((0, CN.c)(nN) && "number" === typeof nN.id && ("string" === typeof nN.text || (0, CN.c)(nN.text) && "string" === typeof nN.text.translationKey)) {
```

#### 375. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2651` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2651) · [Before (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2651)

```diff
-           (0, Jp.f)(tt, pt.text, !0 === pt.destructive, (pt => {
+           (0, Ne.l)(NN, nN.text, !0 === nN.destructive, (nN => {
```

#### 376. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2654` → after: `L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2654) · [Before (L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2654)

```diff
-               Ae: pt
+               dF: nN
```

#### 377. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2658-L2663` → after: `L2658-L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2658-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2658-L2663) · [Before (L2658-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2658-L2663)

```diff
-       })), (0, ft.m)(kt.wc.TopRightHelper, (tt => {
-         const pt = (0, Wt.j)(tt);
-         void 0 !== pt && et.m.bm("TopRightHelper", pt, !0)
-       })), (0, ft.m)(kt.wc.TaskProgress, (tt => {
-         const pt = (0, Wt.j)(tt);
-         (0, Wt.e)(pt) && "string" === typeof pt.taskId && "number" === typeof pt.progress && (0, Ep.c)({
+       })), (0, jN.l)(fN.uc.TopRightHelper, (NN => {
+         const nN = (0, CN.g)(NN);
+         void 0 !== nN && FN.k.dr("TopRightHelper", nN, !0)
+       })), (0, jN.l)(fN.uc.TaskProgress, (NN => {
+         const nN = (0, CN.g)(NN);
+         (0, CN.c)(nN) && "string" === typeof nN.taskId && "number" === typeof nN.progress && (0, qn.c)({
```

#### 378. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2667-L2671` → after: `L2667-L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2667-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2667-L2671) · [Before (L2667-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2667-L2671)

```diff
-       }))), jh || (jh = !0, (0, ft.m)(st.p, (tt => {
-         const pt = (0, Wt.h)(st.p, tt);
-         (0, Wt.e)(pt) && et.m.bm("showShopFromServer", {
-           toggle: pt.Zh,
-           yh: pt.yh
+       }))), se || (se = !0, (0, jN.l)(oN.u, (NN => {
+         const nN = (0, CN.e)(oN.u, NN);
+         (0, CN.c)(nN) && FN.k.dr("showShopFromServer", {
+           toggle: nN.ke,
+           Ue: nN.Ue
```

#### 379. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2673-L2677` → after: `L2673-L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2673-L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2673-L2677) · [Before (L2673-L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2673-L2677)

```diff
-       })), (0, ft.m)(kt.wc.OverShopInfo, (tt => {
-         const pt = (0, Wt.j)(tt);
-         (0, Wt.e)(pt) && et.m.bm("overShopInfo", pt.info, !0)
-       })), (0, ft.m)(kt.wc.ShowShopTutorial, (() => {
-         et.m.bm("showShopTutorial", null, !0)
+       })), (0, jN.l)(fN.uc.OverShopInfo, (NN => {
+         const nN = (0, CN.g)(NN);
+         (0, CN.c)(nN) && FN.k.dr("overShopInfo", nN.info, !0)
+       })), (0, jN.l)(fN.uc.ShowShopTutorial, (() => {
+         FN.k.dr("showShopTutorial", null, !0)
```

#### 380. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2680-L2687` → after: `L2680-L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2680-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2680-L2687) · [Before (L2680-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2680-L2687)

```diff
-         (0, oh.resetLeaveEvents)(), null === (tt = Dh) || void 0 === tt || tt(), Dh = (0, ft.d)() ? (0, Qh.onVisitSessionGameServerConnected)(ft.d) : null, (0, ft.d)() || et.m.pI()
-       })), (0, ft.m)(kt.wc.SetCookie, (tt => {
-         const pt = (0, Wt.j)(tt),
-           ht = (0, Fp.d)().gameNameWithVariation;
-         (0, Wt.e)(pt) && "string" === typeof pt.key && null !== ht && (0, Ih.setCookie)(ht, pt.key, pt.value)
-       })), (0, ft.m)(kt.wc.LeaveValues, (tt => {
-         const pt = (0, Wt.j)(tt);
-         if ((0, Wt.e)(pt) && "string" === typeof pt.leaveEventType) {
+         (0, Ye.resetLeaveEvents)(), null === (NN = Ze) || void 0 === NN || NN(), Ze = (0, jN.d)() ? (0, Je.onVisitSessionGameServerConnected)(jN.d) : null, (0, jN.d)() || FN.k.pR()
+       })), (0, jN.l)(fN.uc.SetCookie, (NN => {
+         const nN = (0, CN.g)(NN),
+           eN = (0, vn.b)().gameNameWithVariation;
+         (0, CN.c)(nN) && "string" === typeof nN.key && null !== eN && (0, ge.setCookie)(eN, nN.key, nN.value)
+       })), (0, jN.l)(fN.uc.LeaveValues, (NN => {
+         const nN = (0, CN.g)(NN);
+         if ((0, CN.c)(nN) && "string" === typeof nN.leaveEventType) {
```

#### 381. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2701-L2703` → after: `L2701-L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2701-L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2701-L2703) · [Before (L2701-L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2701-L2703)

```diff
-       })), (0, ft.m)(kt.wc.CustomAnalyticsEvent, (tt => {
-         const pt = (0, Wt.j)(tt);
-         if ((0, Wt.e)(pt) && "string" === typeof pt.cat1) {
+       })), (0, jN.l)(fN.uc.CustomAnalyticsEvent, (NN => {
+         const nN = (0, CN.g)(NN);
+         if ((0, CN.c)(nN) && "string" === typeof nN.cat1) {
```

#### 382. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2717-L2719` → after: `L2717-L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2717-L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2717-L2719) · [Before (L2717-L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2717-L2719)

```diff
-       })), (0, ft.m)(kt.wc.ProgressionEvent, (tt => {
-         const pt = (0, Wt.j)(tt);
-         if ((0, Wt.e)(pt)) {
+       })), (0, jN.l)(fN.uc.ProgressionEvent, (NN => {
+         const nN = (0, CN.g)(NN);
+         if ((0, CN.c)(nN)) {
```

#### 383. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2735-L2737` → after: `L2735-L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2735-L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2735-L2737) · [Before (L2735-L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2735-L2737)

```diff
-       })), (0, ft.m)(kt.wc.ResourceEvent, (tt => {
-         const pt = (0, Wt.j)(tt);
-         if ((0, Wt.e)(pt)) {
+       })), (0, jN.l)(fN.uc.ResourceEvent, (NN => {
+         const nN = (0, CN.g)(NN);
+         if ((0, CN.c)(nN)) {
```

#### 384. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2753-L2755` → after: `L2753-L2755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2753-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2753-L2755) · [Before (L2753-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2753-L2755)

```diff
-       })), (0, ft.m)(kt.wc.LeaderboardResponse, (tt => {
-         const pt = (0, Wt.j)(tt);
-         if ((0, Wt.e)(pt)) {
+       })), (0, jN.l)(fN.uc.LeaderboardResponse, (NN => {
+         const nN = (0, CN.g)(NN);
+         if ((0, CN.c)(nN)) {
```

#### 385. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2762` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2762) · [Before (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2762)

```diff
-           et.m.bm("leaderboardResponse", {
+           FN.k.dr("leaderboardResponse", {
```

#### 386. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2769-L2776` → after: `L2769-L2776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2769-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2769-L2776) · [Before (L2769-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2769-L2776)

```diff
-       })), (0, ft.m)(st.y, (tt => {
-         const pt = (0, Wt.h)(st.y, tt);
-         "string" === typeof pt && (0, Yh.d)(tt.conn, pt)
-       })), (0, ft.m)(st.z, (tt => {
-         const pt = (0, Wt.h)(st.z, tt);
-         "string" === typeof pt && console.error(`[logErrorToConsole]: ${pt}`)
-       }))), Ft(), (0, Wh.b)(), vp || (vp = !0, (0, ft.m)(st.i, (tt => {
-         const pt = (0, Wt.h)(st.i, tt);
+       })), (0, jN.l)(oN.A, (NN => {
+         const nN = (0, CN.e)(oN.A, NN);
+         "string" === typeof nN && (0, ie.b)(NN.conn, nN)
+       })), (0, jN.l)(oN.B, (NN => {
+         const nN = (0, CN.e)(oN.B, NN);
+         "string" === typeof nN && console.error(`[logErrorToConsole]: ${nN}`)
+       }))), vN(), (0, Me.b)(), Sn || (Sn = !0, (0, jN.l)(oN.m, (NN => {
+         const nN = (0, CN.e)(oN.m, NN);
```

#### 387. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2778` → after: `L2778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2778) · [Before (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2778)

```diff
-       }))), ap(), Xp(), Vt || (Vt = !0, (0, At.v)(ct)), Lt.gameBridge.attach(aL), wL()
+       }))), zn(), cn(), PN || (PN = !0, (0, VN.r)(EN)), tN.gameBridge.attach(qt), xt()
```

#### 388. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2781` → after: `L2781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2781) · [Before (L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2781)

```diff
-   39926: (tt, pt, ht) => {
+   39911: (NN, nN, eN) => {
```

#### 389. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2783` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2783) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2783)

```diff
-       c: () => bt,
+       e: () => uN,
```

#### 390. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2786` → after: `L2786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2786) · [Before (L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2786)

```diff
-     var Lt = ht(39932);
+     var tN = eN(39918);
```

#### 391. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2791` → after: `L2791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2791) · [Before (L2791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2791)

```diff
-       return Rt ??= ht.e(83).then((() => ht(46e3))).catch((tt => {
+       return ON ??= eN.e(83).then((() => eN(45918))).catch((NN => {
```

#### 392. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2797` → after: `L2797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2797) · [Before (L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2797)

```diff
-       return At ??= Promise.all([bt(), (0, Lt.d)()]).then((tt => {
+       return VN ??= Promise.all([uN(), (0, tN.e)()]).then((NN => {
```

#### 393. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2805` → after: `L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2805) · [Before (L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2805)

```diff
-   39773: (tt, pt, ht) => {
+   39745: (NN, nN, eN) => {
```

#### 394. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2807` → after: `L2807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2807) · [Before (L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2807)

```diff
-       d: () => Rt
+       c: () => ON
```

#### 395. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2845` → after: `L2845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2845) · [Before (L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2845)

```diff
-           if (pt > 0 && ht.searchParams.set("cache-bust", `${Date.now()}-${pt}`), await this.fetchWhole(ht, tt)) return this.scriptUrl = ht, !0;
+           if (nN > 0 && eN.searchParams.set("cache-bust", `${Date.now()}-${nN}`), await this.fetchWhole(eN, NN)) return this.scriptUrl = eN, !0;
```

#### 396. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2887` → after: `L2887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2887) · [Before (L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2887)

```diff
-   41186: (tt, pt, ht) => {
+   41224: (NN, nN, eN) => {
```

#### 397. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2889` → after: `L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L2889) · [Before (L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L2889)

```diff
-       c: () => Lt
+       d: () => tN
```

#### 398. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3051` → after: `L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L3051) · [Before (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L3051)

```diff
-   37469: (tt, pt, ht) => {
+   37451: (NN, nN, eN) => {
```

#### 399. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3053-L3054` → after: `L3053-L3054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3053-L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L3053-L3054) · [Before (L3053-L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L3053-L3054)

```diff
-       e: () => Lt,
-       g: () => Rt
+       c: () => tN,
+       d: () => ON
```

#### 400. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3059` → after: `L3059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L3059) · [Before (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L3059)

```diff
-   43370: (tt, pt, ht) => {
+   43381: (NN, nN, eN) => {
```

#### 401. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3061-L3062` → after: `L3061-L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3061-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playGameSources.js#L3061-L3062) · [Before (L3061-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playGameSources.js#L3061-L3062)

```diff
-       c: () => Lt,
-       e: () => Rt
+       d: () => tN,
+       f: () => ON
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/playerCountDebug.js` (8wx45.6e265ffb → hvkwon.28d2233f)

- **File**: `bundles/bloxd.io/chunks/js/playerCountDebug.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a)

#### 1. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L4)

```diff
-   58758: (tt, pt, ht) => {
+   58821: (NN, nN, eN) => {
```

#### 2. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L8-L9)

```diff
-     var Lt = ht(45667),
-       Rt = ht(2792);
+     var tN = eN(45584),
+       ON = eN(2892);
```

#### 3. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L14)

```diff
-       bt || (bt = !0, (0, Lt.b)((tt => {
+       uN || (uN = !0, (0, tN.c)((NN => {
```

#### 4. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L20-L21)

```diff
-       const tt = Lt.c.ids().length;
-       0 !== tt && tt !== At && (At = tt, (0, Rt.j)("playercount", `players ${tt}`))
+       const NN = tN.f.ids().length;
+       0 !== NN && NN !== VN && (VN = NN, (0, ON.l)("playercount", `players ${NN}`))
```

#### 5. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L24)

```diff
-   45667: (tt, pt, ht) => {
+   45584: (NN, nN, eN) => {
```

#### 6. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L27-L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L28)

```diff
-       g: () => mt
+       f: () => FN,
+       i: () => rN
```

#### 7. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L30-L35` → after: `L30-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L30-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L30-L35) · [Before (L30-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L30-L35)

```diff
-     var Lt = ht(43344),
-       Rt = ht(2395),
-       At = ht(1518),
-       bt = ht(45445),
-       Ut = ht(45451),
-       Gt = ht(45463);
+     var tN = eN(43352),
+       ON = eN(2435),
+       VN = eN(1534),
+       uN = eN(45358),
+       KN = eN(45365),
+       HN = eN(45381);
```

#### 8. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L42)

```diff
-     const Tt = new At.e;
+     const dN = new VN.d;
```

#### 9. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L50-L51) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L50-L51)

```diff
-     }(0, Gt.m)(bt.W, (tt => {
-       const pt = (0, Ut.h)(bt.W, tt);
+     }(0, HN.l)(uN.W, (NN => {
+       const nN = (0, KN.e)(uN.W, NN);
```

#### 10. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L53)

```diff
-       const ht = pt.NA.some((tt => {
+       const eN = nN.WV.some((NN => {
```

#### 11. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L55-L56` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L55-L56) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L55-L56)

```diff
-             wA: pt,
-             xA: ht
+             zV: nN,
+             qV: eN
```

#### 12. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L76)

```diff
-         Rt.e.replaceAll(tt)
+         ON.d.replaceAll(NN)
```

#### 13. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L82-L83` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L82-L83) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L82-L83)

```diff
-     })), (0, Gt.m)(bt.K, (tt => {
-       const pt = (0, Ut.h)(bt.K, tt);
+     })), (0, HN.l)(uN.P, (NN => {
+       const nN = (0, KN.e)(uN.P, NN);
```

#### 14. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L86-L88` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L86-L88) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L86-L88)

```diff
-             xL: tt,
-             HL: ht,
-             VL: Lt
+             nO: NN,
+             eO: eN,
+             tO: tN
```

#### 15. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L100)

```diff
-       et.clear(), kt = {}, Rt.e.clear(), rt({
+       FN.clear(), fN = {}, ON.d.clear(), BN({
```

#### 16. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L104)

```diff
-     })), (0, Gt.i)((() => {
+     })), (0, HN.h)((() => {
```

#### 17. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L111)

```diff
-   43344: (tt, pt, ht) => {
+   43352: (NN, nN, eN) => {
```

#### 18. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L125-L126) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L125-L126)

```diff
-         for (const Lt of tt.NA) {
-           let tt = this.members.get(Lt.wA);
+         for (const tN of NN.WV) {
+           let NN = this.members.get(tN.zV);
```

#### 19. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L130-L131` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L130-L131) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L130-L131)

```diff
-             }, this.members.set(Lt.wA, tt), pt.added.push(Lt.wA)), null !== Lt.xA && (tt.name = Lt.xA), null !== Lt.HA || Lt.VA.length > 0) {
-             const ht = null === Lt.HA ? {} : JSON.parse(Lt.HA);
+             }, this.members.set(tN.zV, NN), nN.added.push(tN.zV)), null !== tN.qV && (NN.name = tN.qV), null !== tN.AV || tN.nu.length > 0) {
+             const eN = null === tN.AV ? {} : JSON.parse(tN.AV);
```

#### 20. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L133)

```diff
-             for (const pt of Lt.VA) delete tt.settings[pt], ht[pt] = void 0;
+             for (const nN of tN.nu) delete NN.settings[nN], eN[nN] = void 0;
```

#### 21. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L135)

```diff
-               playerId: Lt.wA,
+               playerId: tN.zV,
```

#### 22. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L140)

```diff
-         for (const Lt of tt.cA) {
+         for (const tN of NN.eu) {
```

#### 23. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L145)

```diff
-             name: null !== (ht = tt.name) && void 0 !== ht ? ht : void 0
+             name: null !== (eN = NN.name) && void 0 !== eN ? eN : void 0
```

#### 24. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/playerCountDebug.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/playerCountDebug.js#L158)

```diff
-         return null !== (pt = null === (ht = this.members.get(tt)) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : void 0
+         return null !== (nN = null === (eN = this.members.get(NN)) || void 0 === eN ? void 0 : eN.name) && void 0 !== nN ? nN : void 0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/procGenWorker.js` (8wx45.6e265ffb → hvkwon.28d2233f)

- **File**: `bundles/bloxd.io/chunks/js/procGenWorker.js` (1985 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2)

#### 1. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/procGenWorker.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/procGenWorker.js#L1)

```diff
- /*! For license information please see 8wx45.procGenWorker.687c5cdf.chunk.js.LICENSE.txt */
+ /*! For license information please see hvkwon.procGenWorker.4b7672ab.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/procGenWorker.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/procGenWorker.js#L4)

```diff
-       2033: tt => {
+       2042: NN => {
```
