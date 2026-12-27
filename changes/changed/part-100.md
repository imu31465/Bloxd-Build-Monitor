# Changed — Bundle Modifications Report (Part 100 / 119)

- **Updated at**: `2026-12-28T00:08 JST`
- **Part**: `100 / 119` (**405** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 099](part-099.md) · [Part 101 →](part-101.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/playGameSources.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/playGameSources.js` (375 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c)

#### 307. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2289-L2291` → after: `L2305-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2305-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2305-L2307) · [Before (L2289-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2289-L2291)

```diff
-             if (null === Nt || rt.isLocal(gt) || Lt >>> Ft.d !== Ft.s.Lifeform) continue;
-             const Yt = rt.wZ(gt),
-               Dt = hS.g[Lt & Ft.e];
+             if (null === GZ || fZ.isLocal(pZ) || yZ >>> dZ.c !== dZ.q.Lifeform) continue;
+             const rZ = fZ.eW(pZ),
+               NZ = As.h[yZ & dZ.e];
```

#### 308. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2294` → after: `L2310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2310) · [Before (L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2294)

```diff
-               name: null !== (kt = tt.clientApi.getEntityName(Nt)) && void 0 !== kt ? kt : null,
+               name: null !== (aZ = ZZ.clientApi.getEntityName(GZ)) && void 0 !== aZ ? aZ : null,
```

#### 309. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2302` → after: `L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2318) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2302)

```diff
-           for (let Bt = 0; Bt < rt.idStr.length; Bt++) null !== rt.idStr[Bt] && rt.kinds[Bt] >>> Ft.d === Ft.s.Item && tt++;
+           for (let QZ = 0; QZ < fZ.idStr.length; QZ++) null !== fZ.idStr[QZ] && fZ.kinds[QZ] >>> dZ.c === dZ.q.Item && ZZ++;
```

#### 310. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2309` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2325) · [Before (L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2309)

```diff
-           if (!tt) return cS.b;
+           if (!ZZ) return es.e;
```

#### 311. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2312-L2313` → after: `L2328-L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2328-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2328-L2329) · [Before (L2312-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2312-L2313)

```diff
-           const kt = yt.h.vx,
-             St = (0, OS.f)(null !== rt && void 0 !== rt ? rt : Bt, kt),
+           const aZ = XZ.h.IC,
+             sZ = (0, Ws.k)(null !== fZ && void 0 !== fZ ? fZ : QZ, aZ),
```

#### 312. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2315` → after: `L2331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2331) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2315)

```diff
-           return Nt ? (0, OS.c)(St, kt, ((rt, Bt, kt) => {
+           return GZ ? (0, Ws.e)(sZ, aZ, ((fZ, QZ, aZ) => {
```

#### 313. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2318-L2320` → after: `L2334-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2334-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2334-L2336) · [Before (L2318-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2318-L2320)

```diff
-           }), Bt) : `The chunk from ${St.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Bt.map(Math.floor).join(" ")}.`
-         }(mS((0, gt.l)()), tt)),
-         worldCodeAiGameState: () => Promise.resolve(bS(mS((0, gt.l)())))
+           }), QZ) : `The chunk from ${sZ.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${QZ.map(Math.floor).join(" ")}.`
+         }(Xs((0, pZ.h)()), ZZ)),
+         worldCodeAiGameState: () => Promise.resolve(Ms(Xs((0, pZ.h)())))
```

#### 314. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2329` → after: `L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2345) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2329)

```diff
-             return null !== (rt = null === (Bt = tt.runtime()) || void 0 === Bt ? void 0 : Bt.currentViewer) && void 0 !== rt ? rt : null
+             return null !== (fZ = null === (QZ = ZZ.runtime()) || void 0 === QZ ? void 0 : QZ.currentViewer) && void 0 !== fZ ? fZ : null
```

#### 315. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2351` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2367) · [Before (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2351)

```diff
-             rt && Bt && rt.seek(Math.max(0, Math.min(Bt.totalTicks - 1, Bt.kn + tt * wt.Gd)))
+             fZ && QZ && fZ.seek(Math.max(0, Math.min(QZ.totalTicks - 1, QZ.oC + ZZ * cZ.Ud)))
```

#### 316. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2357-L2358` → after: `L2373-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2373-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2373-L2374) · [Before (L2357-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2357-L2358)

```diff
-                 Bt = null !== (tt = null === rt || void 0 === rt ? void 0 : rt.view) && void 0 !== tt ? tt : null;
-               return null === rt || null === Bt || Bt.state === wt.rd.None ? (Lt = null, null) : (Lt = (0, nt.q)(Lt, {
+                 QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null;
+               return null === fZ || null === QZ || QZ.state === cZ.Hd.None ? (yZ = null, null) : (yZ = (0, CZ.o)(yZ, {
```

#### 317. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2360` → after: `L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2376) · [Before (L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2360)

```diff
-                 kn: Bt.kn,
+                 oC: QZ.oC,
```

#### 318. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2362-L2363` → after: `L2378-L2379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2378-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2378-L2379) · [Before (L2362-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2362-L2363)

```diff
-                 hn: wt.Gd,
-                 playing: Bt.state === wt.rd.Playing,
+                 YC: cZ.Ud,
+                 playing: QZ.state === cZ.Hd.Playing,
```

#### 319. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2372-L2373` → after: `L2388-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2388-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2388-L2389) · [Before (L2372-L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2372-L2373)

```diff
-                 Bt = null !== (tt = null === rt || void 0 === rt ? void 0 : rt.view) && void 0 !== tt ? tt : null;
-               return null === rt || null === Bt || Bt.state === wt.rd.None ? (Yt = null, null) : (Yt = (0, nt.q)(Yt, {
+                 QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null;
+               return null === fZ || null === QZ || QZ.state === cZ.Hd.None ? (rZ = null, null) : (rZ = (0, CZ.o)(rZ, {
```

#### 320. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2383` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2399) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2383)

```diff
-               return null !== (rt = null === (Bt = tt.runtime()) || void 0 === Bt ? void 0 : Bt.recorder.current) && void 0 !== rt ? rt : mB.b.states.replayRecorder.current()
+               return null !== (fZ = null === (QZ = ZZ.runtime()) || void 0 === QZ ? void 0 : QZ.recorder.current) && void 0 !== fZ ? fZ : XQ.c.states.replayRecorder.current()
```

#### 321. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2386-L2388` → after: `L2402-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2402-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2402-L2404) · [Before (L2386-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2386-L2388)

```diff
-               current: cB.b,
-               watch: tt => (0, xt.j)("replayViewer|videoExportChanged", (() => {
-                 tt((0, cB.b)())
+               current: eQ.d,
+               watch: ZZ => (0, IZ.p)("replayViewer|videoExportChanged", (() => {
+                 ZZ((0, eQ.d)())
```

#### 322. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2401` → after: `L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2417) · [Before (L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2401)

```diff
-             !0 === (null === (kt = gt()) || void 0 === kt ? void 0 : kt.isOpen) && Promise.all([Bt.e(138), Bt.e(93)]).then((() => Bt(65090))).then((Bt => {
+             !0 === (null === (aZ = pZ()) || void 0 === aZ ? void 0 : aZ.isOpen) && Promise.all([QZ.e(138), QZ.e(93)]).then((() => QZ(65932))).then((QZ => {
```

#### 323. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2409` → after: `L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2425) · [Before (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2409)

```diff
-                   return null !== (rt = null === (Bt = tt.canvas) || void 0 === Bt ? void 0 : Bt.call(tt)) && void 0 !== rt ? rt : null
+                   return null !== (fZ = null === (QZ = ZZ.canvas) || void 0 === QZ ? void 0 : QZ.call(ZZ)) && void 0 !== fZ ? fZ : null
```

#### 324. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2425` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2441) · [Before (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2425)

```diff
-               if ((0, cB.b)()) return;
+               if ((0, eQ.d)()) return;
```

#### 325. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2436` → after: `L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2452) · [Before (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2436)

```diff
-                   null !== rt && void 0 !== rt && rt.view && rt.setSpeed((0, PB.e)(rt.view.speed, "replaySpeedUp" === tt ? "up" : "down"));
+                   null !== fZ && void 0 !== fZ && fZ.view && fZ.setSpeed((0, LQ.g)(fZ.view.speed, "replaySpeedUp" === ZZ ? "up" : "down"));
```

#### 326. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2444` → after: `L2460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2460) · [Before (L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2444)

```diff
-               (0, cB.b)() || (tt ? null === (rt = gt()) || void 0 === rt || rt.play() : null === (Bt = gt()) || void 0 === Bt || Bt.pause())
+               (0, eQ.d)() || (ZZ ? null === (fZ = pZ()) || void 0 === fZ || fZ.play() : null === (QZ = pZ()) || void 0 === QZ || QZ.pause())
```

#### 327. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2449` → after: `L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2465) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2449)

```diff
-                 kn: Bt,
+                 oC: QZ,
```

#### 328. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2493` → after: `L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2509) · [Before (L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2493)

```diff
-               return !(0, cB.b)() && (null !== (rt = null === (Bt = gt()) || void 0 === Bt ? void 0 : Bt.crop(kt, St)) && void 0 !== rt && rt)
+               return !(0, eQ.d)() && (null !== (fZ = null === (QZ = pZ()) || void 0 === QZ ? void 0 : QZ.crop(aZ, sZ)) && void 0 !== fZ && fZ)
```

#### 329. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2498` → after: `L2514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2514) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2498)

```diff
-                 Bt.e(166).then((() => Bt(42281))).then((rt => {
+                 QZ.e(165).then((() => QZ(42725))).then((fZ => {
```

#### 330. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2529` → after: `L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2545) · [Before (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2529)

```diff
-               (0, cr.g)(rt) && (null === (Bt = tt.runtime()) || void 0 === Bt || Bt.recorder.viewerShown(rt))
+               (0, Lf.h)(fZ) && (null === (QZ = ZZ.runtime()) || void 0 === QZ || QZ.recorder.viewerShown(fZ))
```

#### 331. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2535` → after: `L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2551) · [Before (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2535)

```diff
-                 sS: St,
+                 lQ: sZ,
```

#### 332. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2537` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2553) · [Before (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2537)

```diff
-                 CS: gt
+                 xQ: pZ
```

#### 333. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2565` → after: `L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2581) · [Before (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2565)

```diff
-               kt = null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.view) && void 0 !== rt ? rt : null;
+               aZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.view) && void 0 !== fZ ? fZ : null;
```

#### 334. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2568` → after: `L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2584) · [Before (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2568)

```diff
-             })(tt) : FB.has(tt) ? Kt.replayAction(tt) : "replayPlayPause" === tt ? Bt && kt && kt.state !== wt.rd.None && Kt.setReplayPlaying(kt.state !== wt.rd.Playing) : "replayChangeCameraMode" === tt ? null === Bt || void 0 === Bt || Bt.cycleCameraMode() : "replayExit" === tt … [truncated]
+             })(ZZ) : EQ.has(ZZ) ? hZ.replayAction(ZZ) : "replayPlayPause" === ZZ ? QZ && aZ && aZ.state !== cZ.Hd.None && hZ.setReplayPlaying(aZ.state !== cZ.Hd.Playing) : "replayChangeCameraMode" === ZZ ? null === QZ || void 0 === QZ || QZ.cycleCameraMode() : "replayExit" === ZZ … [truncated]
```

#### 335. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2578` → after: `L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2594) · [Before (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2578)

```diff
-               return !0 !== (null === (rt = gt()) || void 0 === rt ? void 0 : rt.isOpen) ? null : null !== (Bt = null === (kt = tt.cameraView) || void 0 === kt ? void 0 : kt.call(tt)) && void 0 !== Bt ? Bt : null
+               return !0 !== (null === (fZ = pZ()) || void 0 === fZ ? void 0 : fZ.isOpen) ? null : null !== (QZ = null === (aZ = ZZ.cameraView) || void 0 === aZ ? void 0 : aZ.call(ZZ)) && void 0 !== QZ ? QZ : null
```

#### 336. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2589` → after: `L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2605) · [Before (L2589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2589)

```diff
-               Bt !== Xt && (Xt = Bt, xt.g.Fx("connectedGameChanged")), rt.fire()
+               QZ !== nZ && (nZ = QZ, IZ.l.jI("connectedGameChanged")), fZ.fire()
```

#### 337. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2598-L2599` → after: `L2614-L2615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2614-L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2614-L2615) · [Before (L2598-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2598-L2599)

```diff
-                   return void((0, cr.c)() || Kt.saveClip())
-               }(0, cB.b)() || ("replayViewerOpen" !== tt ? tt.startsWith("replay") && ((0, cr.c)() || !0 === (null === (rt = gt()) || void 0 === rt ? void 0 : rt.inPlayback)) && Zt(tt) : Wt("toggle"))
+                   return void((0, Lf.d)() || hZ.saveClip())
+               }(0, eQ.d)() || ("replayViewerOpen" !== ZZ ? ZZ.startsWith("replay") && ((0, Lf.d)() || !0 === (null === (fZ = pZ()) || void 0 === fZ ? void 0 : fZ.inPlayback)) && oZ(ZZ) : qZ("toggle"))
```

#### 338. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2604` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2620) · [Before (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2604)

```diff
-         runtime: St.o,
+         runtime: sZ.r,
```

#### 339. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2607` → after: `L2623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2623) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2607)

```diff
-           const rt = null === (tt = (0, gt.l)()) || void 0 === tt ? void 0 : tt.renderFrame;
+           const fZ = null === (ZZ = (0, pZ.h)()) || void 0 === ZZ ? void 0 : ZZ.renderFrame;
```

#### 340. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2617` → after: `L2633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2633) · [Before (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2617)

```diff
-           return null !== (tt = null === (rt = (Bt = (0, Nt.G)()).canvas) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : null
+           return null !== (ZZ = null === (fZ = (QZ = (0, GZ.N)()).canvas) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : null
```

#### 341. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2619` → after: `L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2635) · [Before (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2619)

```diff
-         freecam: St.l
+         freecam: sZ.n
```

#### 342. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2624` → after: `L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2640) · [Before (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2624)

```diff
-           ...Or.j,
+           ...Af.i,
```

#### 343. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2634` → after: `L2649-L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2649-L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2649-L2650) · [Before (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2634)

```diff
-           ...EB.j,
+           ...UZ.e,
+           ...Za.g,
```

#### 344. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2637` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2653) · [Before (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2637)

```diff
-           ...Tt.k
+           ...PZ.j
```

#### 345. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2643` → after: `L2659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2659) · [Before (L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2643)

```diff
-           ...Or.c,
+           ...Af.b,
```

#### 346. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2646` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2662) · [Before (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2646)

```diff
-           ...Tt.i,
+           ...PZ.f,
```

#### 347. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2655` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2671) · [Before (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2655)

```diff
-           ...Or.h,
+           ...Af.g,
```

#### 348. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2661` → after: `L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2677) · [Before (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2661)

```diff
-           ...EB.k,
+           ...Za.i,
```

#### 349. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2671-L2675` → after: `L2687-L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2687-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2687-L2691) · [Before (L2671-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2671-L2675)

```diff
-       (0, Lt.f)(Pt.i), (0, St.s)(FS.feed), (0, ut.g)(), XB(), HB || (HB = !0, (0, Pt.h)(zt.w, (tt => {
-         const rt = (0, ot.e)(zt.w, tt);
-         (0, ot.c)(rt) && xt.g.Fx("showShopFromServer", {
-           toggle: rt.sN,
-           CN: rt.CN
+       (0, yZ.f)(SZ.o), (0, sZ.u)(Es.feed), (0, UZ.f)(), JQ(), lQ || (lQ = !0, (0, SZ.n)(YZ.n, (ZZ => {
+         const fZ = (0, FZ.g)(YZ.n, ZZ);
+         (0, FZ.d)(fZ) && IZ.l.jI("showShopFromServer", {
+           toggle: fZ.yf,
+           rf: fZ.rf
```

#### 350. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2677-L2682` → after: `L2693-L2698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2693-L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2693-L2698) · [Before (L2677-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2677-L2682)

```diff
-       })), (0, Pt.h)(Qt.Pc.OverShopInfo, (tt => {
-         const rt = (0, ot.f)(tt);
-         (0, ot.c)(rt) && xt.g.Fx("overShopInfo", rt.info, !0)
-       })), (0, Pt.h)(Qt.Pc.ShowShopTutorial, (() => {
-         xt.g.Fx("showShopTutorial", null, !0)
-       }))), qB || (qB = !0, (0, Pt.c)((() => {
+       })), (0, SZ.n)(JZ.Nc.OverShopInfo, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         (0, FZ.d)(fZ) && IZ.l.jI("overShopInfo", fZ.info, !0)
+       })), (0, SZ.n)(JZ.Nc.ShowShopTutorial, (() => {
+         IZ.l.jI("showShopTutorial", null, !0)
+       }))), OQ || (OQ = !0, (0, SZ.g)((() => {
```

#### 351. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2684-L2691` → after: `L2700-L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2700-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2700-L2707) · [Before (L2684-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2684-L2691)

```diff
-         (0, TB.resetLeaveEvents)(), null === (tt = zB) || void 0 === tt || tt(), zB = (0, Pt.b)() ? (0, JB.onVisitSessionGameServerConnected)(Pt.b) : null, (0, Pt.b)() || xt.g.jW()
-       })), (0, Pt.h)(Qt.Pc.SetCookie, (tt => {
-         const rt = (0, ot.f)(tt),
-           Bt = (0, vr.b)().gameNameWithVariation;
-         (0, ot.c)(rt) && "string" === typeof rt.key && null !== Bt && (0, uB.setCookie)(Bt, rt.key, rt.value)
-       })), (0, Pt.h)(Qt.Pc.LeaveValues, (tt => {
-         const rt = (0, ot.f)(tt);
-         if ((0, ot.c)(rt) && "string" === typeof rt.leaveEventType) {
+         (0, kQ.resetLeaveEvents)(), null === (ZZ = FQ) || void 0 === ZZ || ZZ(), FQ = (0, SZ.c)() ? (0, DQ.onVisitSessionGameServerConnected)(SZ.c) : null, (0, SZ.c)() || IZ.l.QJ()
+       })), (0, SZ.n)(JZ.Nc.SetCookie, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ),
+           QZ = (0, xf.e)().gameNameWithVariation;
+         (0, FZ.d)(fZ) && "string" === typeof fZ.key && null !== QZ && (0, VQ.setCookie)(QZ, fZ.key, fZ.value)
+       })), (0, SZ.n)(JZ.Nc.LeaveValues, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         if ((0, FZ.d)(fZ) && "string" === typeof fZ.leaveEventType) {
```

#### 352. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2705-L2707` → after: `L2721-L2723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2721-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2721-L2723) · [Before (L2705-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2705-L2707)

```diff
-       })), (0, Pt.h)(Qt.Pc.CustomAnalyticsEvent, (tt => {
-         const rt = (0, ot.f)(tt);
-         if ((0, ot.c)(rt) && "string" === typeof rt.cat1) {
+       })), (0, SZ.n)(JZ.Nc.CustomAnalyticsEvent, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         if ((0, FZ.d)(fZ) && "string" === typeof fZ.cat1) {
```

#### 353. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2721-L2723` → after: `L2737-L2739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2737-L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2737-L2739) · [Before (L2721-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2721-L2723)

```diff
-       })), (0, Pt.h)(Qt.Pc.ProgressionEvent, (tt => {
-         const rt = (0, ot.f)(tt);
-         if ((0, ot.c)(rt)) {
+       })), (0, SZ.n)(JZ.Nc.ProgressionEvent, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         if ((0, FZ.d)(fZ)) {
```

#### 354. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2739-L2741` → after: `L2755-L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2755-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2755-L2757) · [Before (L2739-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2739-L2741)

```diff
-       })), (0, Pt.h)(Qt.Pc.ResourceEvent, (tt => {
-         const rt = (0, ot.f)(tt);
-         if ((0, ot.c)(rt)) {
+       })), (0, SZ.n)(JZ.Nc.ResourceEvent, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         if ((0, FZ.d)(fZ)) {
```

#### 355. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2757-L2759` → after: `L2773-L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2773-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2773-L2775) · [Before (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2757-L2759)

```diff
-       })), (0, Pt.h)(Qt.Pc.LeaderboardResponse, (tt => {
-         const rt = (0, ot.f)(tt);
-         if ((0, ot.c)(rt)) {
+       })), (0, SZ.n)(JZ.Nc.LeaderboardResponse, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         if ((0, FZ.d)(fZ)) {
```

#### 356. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2766` → after: `L2782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2782) · [Before (L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2766)

```diff
-           xt.g.Fx("leaderboardResponse", {
+           IZ.l.jI("leaderboardResponse", {
```

#### 357. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2773-L2782` → after: `L2789-L2798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2789-L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2789-L2798) · [Before (L2773-L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2773-L2782)

```diff
-       })), (0, Pt.h)(zt.E, (tt => {
-         const rt = (0, ot.e)(zt.E, tt);
-         "string" === typeof rt && (0, AB.c)(tt.conn, rt)
-       })), (0, Pt.h)(zt.F, (tt => {
-         const rt = (0, ot.e)(zt.F, tt);
-         "string" === typeof rt && console.error(`[logErrorToConsole]: ${rt}`)
-       }))), It(), (0, EB.e)(), Gr || (Gr = !0, (0, Pt.h)(zt.m, (tt => {
-         const rt = (0, ot.e)(zt.m, tt);
-         void 0 !== rt && (0, Ir.n)(rt)
-       }))), LB(), Jr(), Nr || (Nr = !0, (0, Nt.r)(gr)), kt.gameBridge.attach(pS), wS()
+       })), (0, SZ.n)(YZ.w, (ZZ => {
+         const fZ = (0, FZ.g)(YZ.w, ZZ);
+         "string" === typeof fZ && (0, YQ.d)(ZZ.conn, fZ)
+       })), (0, SZ.n)(YZ.z, (ZZ => {
+         const fZ = (0, FZ.g)(YZ.z, ZZ);
+         "string" === typeof fZ && console.error(`[logErrorToConsole]: ${fZ}`)
+       }))), lZ(), (0, Za.b)(), jf || (jf = !0, (0, SZ.n)(YZ.d, (ZZ => {
+         const fZ = (0, FZ.g)(YZ.d, ZZ);
+         void 0 !== fZ && (0, wf.v)(fZ)
+       }))), rQ(), Df(), sf || (sf = !0, (0, GZ.t)(Gf)), aZ.gameBridge.attach(ts), bs()
```

#### 358. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2785` → after: `L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2801) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2785)

```diff
-   41794: (tt, rt, Bt) => {
+   42237: (ZZ, fZ, QZ) => {
```

#### 359. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2788` → after: `L2804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2804) · [Before (L2788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2788)

```diff
-       g: () => Lt
+       f: () => yZ
```

#### 360. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2790` → after: `L2806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2806) · [Before (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2790)

```diff
-     var kt = Bt(41799);
+     var aZ = QZ(42244);
```

#### 361. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2795` → after: `L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2811) · [Before (L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2795)

```diff
-       return St ??= Bt.e(86).then((() => Bt(44592))).catch((tt => {
+       return sZ ??= QZ.e(86).then((() => QZ(45146))).catch((ZZ => {
```

#### 362. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2801` → after: `L2817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2817) · [Before (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2801)

```diff
-       return Nt ??= Promise.all([gt(), (0, kt.d)()]).then((tt => {
+       return GZ ??= Promise.all([pZ(), (0, aZ.h)()]).then((ZZ => {
```

#### 363. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2809` → after: `L2825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2825) · [Before (L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2809)

```diff
-   9987: (tt, rt, Bt) => {
+   10258: (ZZ, fZ, QZ) => {
```

#### 364. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2822` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2838) · [Before (L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2822)

```diff
-       g: () => kt
+       i: () => aZ
```

#### 365. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2850` → after: `L2866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2866) · [Before (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2850)

```diff
-   42590: (tt, rt, Bt) => {
+   43037: (ZZ, fZ, QZ) => {
```

#### 366. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2852` → after: `L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2868) · [Before (L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2852)

```diff
-       c: () => gt,
+       e: () => pZ,
```

#### 367. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2854-L2856` → after: `L2870-L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2870-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2870-L2872) · [Before (L2854-L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2854-L2856)

```diff
-       i: () => Nt,
-       k: () => Lt,
-       o: () => Yt
+       g: () => GZ,
+       j: () => yZ,
+       l: () => rZ
```

#### 368. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2858` → after: `L2874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2874) · [Before (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2858)

```diff
-     var kt = Bt(799);
+     var aZ = QZ(764);
```

#### 369. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2867` → after: `L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2883) · [Before (L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2867)

```diff
-       return (0, kt.C)(rt) ? {
+       return (0, aZ.B)(fZ) ? {
```

#### 370. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2872` → after: `L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2888) · [Before (L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2872)

```diff
-   10144: (tt, rt, Bt) => {
+   10393: (ZZ, fZ, QZ) => {
```

#### 371. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2874` → after: `L2890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L2890) · [Before (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L2874)

```diff
-       e: () => kt
+       b: () => aZ
```

#### 372. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3036` → after: `L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L3052) · [Before (L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L3036)

```diff
-   39383: (tt, rt, Bt) => {
+   39848: (ZZ, fZ, QZ) => {
```

#### 373. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3038` → after: `L3054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L3054) · [Before (L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L3038)

```diff
-       b: () => kt,
+       d: () => aZ,
```

#### 374. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3044` → after: `L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L3060) · [Before (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L3044)

```diff
-   8128: (tt, rt, Bt) => {
+   8407: (ZZ, fZ, QZ) => {
```

#### 375. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3046` → after: `L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playGameSources.js#L3062) · [Before (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playGameSources.js#L3046)

```diff
-       c: () => kt
+       b: () => aZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/playerCountDebug.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/playerCountDebug.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a)

#### 1. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L4)

```diff
-   55411: (tt, rt, Bt) => {
+   55937: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L8-L9)

```diff
-     var kt = Bt(44349),
-       St = Bt(1652);
+     var aZ = QZ(44857),
+       sZ = QZ(2275);
```

#### 3. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L14)

```diff
-       gt || (gt = !0, (0, kt.d)((tt => {
+       pZ || (pZ = !0, (0, aZ.b)((ZZ => {
```

#### 4. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L20-L21)

```diff
-       const tt = kt.g.ids().length;
-       0 !== tt && tt !== Nt && (Nt = tt, (0, St.l)("playercount", `players ${tt}`))
+       const ZZ = aZ.f.ids().length;
+       0 !== ZZ && ZZ !== GZ && (GZ = ZZ, (0, sZ.i)("playercount", `players ${ZZ}`))
```

#### 5. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L24)

```diff
-   44349: (tt, rt, Bt) => {
+   44857: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L26-L28` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L26-L28) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L26-L28)

```diff
-       d: () => nt,
-       g: () => Yt,
-       j: () => dt
+       b: () => CZ,
+       f: () => rZ,
+       g: () => gZ
```

#### 7. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L30-L34` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L30-L34) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L30-L34)

```diff
-     var kt = Bt(2579),
-       St = Bt(1588),
-       Nt = Bt(44e3),
-       gt = Bt(44005),
-       Lt = Bt(44019);
+     var aZ = QZ(2645),
+       sZ = QZ(1610),
+       GZ = QZ(44476),
+       pZ = QZ(44481),
+       yZ = QZ(44501);
```

#### 8. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L45-L46` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L45-L46) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L45-L46)

```diff
-         for (const kt of tt.qS) {
-           let tt = this.members.get(kt.zS);
+         for (const aZ of ZZ.Ms) {
+           let ZZ = this.members.get(aZ.Xs);
```

#### 9. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L50-L51) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L50-L51)

```diff
-             }, this.members.set(kt.zS, tt), rt.added.push(kt.zS)), null !== kt.lS && (tt.name = kt.lS), null !== kt.oS || kt.eS.length > 0) {
-             const Bt = null === kt.oS ? {} : JSON.parse(kt.oS);
+             }, this.members.set(aZ.Xs, ZZ), fZ.added.push(aZ.Xs)), null !== aZ.ds && (ZZ.name = aZ.ds), null !== aZ.Es || aZ.Hs.length > 0) {
+             const QZ = null === aZ.Es ? {} : JSON.parse(aZ.Es);
```

#### 10. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L53)

```diff
-             for (const rt of kt.eS) delete tt.settings[rt], Bt[rt] = void 0;
+             for (const fZ of aZ.Hs) delete ZZ.settings[fZ], QZ[fZ] = void 0;
```

#### 11. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L55)

```diff
-               playerId: kt.zS,
+               playerId: aZ.Xs,
```

#### 12. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L60)

```diff
-         for (const kt of tt.HS) {
+         for (const aZ of ZZ.Ps) {
```

#### 13. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L65)

```diff
-             name: null !== (Bt = tt.name) && void 0 !== Bt ? Bt : void 0
+             name: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : void 0
```

#### 14. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L78)

```diff
-         return null !== (rt = null === (Bt = this.members.get(tt)) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : void 0
+         return null !== (fZ = null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : void 0
```

#### 15. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L97)

```diff
-     const xt = new St.d;
+     const IZ = new sZ.b;
```

#### 16. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L105-L106` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L105-L106) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L105-L106)

```diff
-     }(0, Lt.h)(Nt.eb, (tt => {
-       const rt = (0, gt.e)(Nt.eb, tt);
+     }(0, yZ.n)(GZ.Z, (ZZ => {
+       const fZ = (0, pZ.g)(GZ.Z, ZZ);
```

#### 17. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L108)

```diff
-       const Bt = rt.qS.some((tt => {
+       const QZ = fZ.Ms.some((ZZ => {
```

#### 18. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L110-L111)

```diff
-             zS: rt,
-             lS: Bt
+             Xs: fZ,
+             ds: QZ
```

#### 19. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L131)

```diff
-         kt.c.replaceAll(tt)
+         aZ.b.replaceAll(ZZ)
```

#### 20. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L137-L138` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L137-L138) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L137-L138)

```diff
-     })), (0, Lt.h)(Nt.T, (tt => {
-       const rt = (0, gt.e)(Nt.T, tt);
+     })), (0, yZ.n)(GZ.L, (ZZ => {
+       const fZ = (0, pZ.g)(GZ.L, ZZ);
```

#### 21. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L141-L143` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L141-L143) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L141-L143)

```diff
-             nB: tt,
-             UB: Bt,
-             iB: kt
+             nZ: ZZ,
+             JZ: QZ,
+             cZ: aZ
```

#### 22. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L154-L155` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L154-L155) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L154-L155)

```diff
-     })), (0, Lt.c)((() => {
-       Yt.clear(), Dt = {}, kt.c.clear(), Ut({
+     })), (0, yZ.g)((() => {
+       rZ.clear(), NZ = {}, aZ.b.clear(), KZ({
```

#### 23. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/playerCountDebug.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L159)

```diff
-     })), (0, Lt.e)((() => {
+     })), (0, yZ.k)((() => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (231 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 1. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L4)

```diff
-   7788: (tt, rt, Bt) => {
+   8073: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L6)

```diff
-       c: () => dt
+       e: () => gZ
```

#### 3. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L8-L11)

```diff
-     var kt = Bt(13),
-       St = Bt(19),
-       Nt = Bt(1582),
-       gt = Bt(1652);
+     var aZ = QZ(20),
+       sZ = QZ(23),
+       GZ = QZ(1608),
+       pZ = QZ(2275);
```

#### 4. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L16)

```diff
-       return "visible" === document.visibilityState && "inGame" === kt.e.get("gameState") && (0, Nt.D)()
+       return "visible" === document.visibilityState && "inGame" === aZ.e.get("gameState") && (0, GZ.v)()
```

#### 5. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L20)

```diff
-       (0, gt.q)() || function(tt, rt, Bt) {
+       (0, pZ.m)() || function(ZZ, fZ, QZ) {
```

#### 6. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L27)

```diff
-           tt(`saved for the player after ${Lt/1e3} s of play`), (0, gt.F)(), St.g.Fx("chat", {
+           ZZ(`saved for the player after ${yZ/1e3} s of play`), (0, pZ.x)(), sZ.l.jI("chat", {
```

#### 7. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L39)

```diff
-   7786: (tt, rt, Bt) => {
+   8067: (ZZ, fZ, QZ) => {
```

#### 8. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L46-L48` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L46-L48) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L46-L48)

```diff
-     var kt = Bt(2447),
-       St = Bt(7788),
-       Nt = Bt(1652);
+     var aZ = QZ(2505),
+       sZ = QZ(8073),
+       GZ = QZ(2275);
```

#### 9. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L68-L69) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L68-L69)

```diff
-         return rt + (1 === (22 >>> tt & 1) ? 4 - Bt : Bt) & 3
-       }(St, Yt(kt), rt), gt = St >>> 1, [Ut, Mt] = Dt(Bt), it = 1 === Nt || 2 === Nt ? Ut : 0, Wt = Nt >= 2 ? Mt : 0, ft = [63 & Bt, Bt >>> 6 & 63, Bt >>> 12 & 63], Kt = [...ft];
+         return fZ + (1 === (22 >>> ZZ & 1) ? 4 - QZ : QZ) & 3
+       }(sZ, rZ(aZ), fZ), pZ = sZ >>> 1, [KZ, vZ] = NZ(QZ), uZ = 1 === GZ || 2 === GZ ? KZ : 0, qZ = GZ >= 2 ? vZ : 0, zZ = [63 & QZ, QZ >>> 6 & 63, QZ >>> 12 & 63], hZ = [...zZ];
```

#### 10. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L83)

```diff
-             kt[Yt] = Bt[Yt] + (kt[Yt] > Bt[Yt] ? Lt : gt)
+             aZ[rZ] = QZ[rZ] + (aZ[rZ] > QZ[rZ] ? yZ : pZ)
```

#### 11. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L85)

```diff
-           if (tt >>> 22 & 1) kt[rt >>> 1] += 0 === (1 & rt) ? dt : -dt;
+           if (ZZ >>> 22 & 1) aZ[fZ >>> 1] += 0 === (1 & fZ) ? gZ : -gZ;
```

#### 12. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L88)

```diff
-             kt[rt] = Bt[rt] + (kt[rt] > Bt[rt] ? nt : xt)
+             aZ[fZ] = QZ[fZ] + (aZ[fZ] > QZ[fZ] ? CZ : IZ)
```

#### 13. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L112)

```diff
-         Nt.push(gt === rt ? `[${Bt}]` : Bt)
+         GZ.push(pZ === fZ ? `[${QZ}]` : QZ)
```

#### 14. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L116)

```diff
-     var Kt = Bt(7794);
+     var hZ = QZ(8082);
```

#### 15. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L119)

```diff
-         this.print = tt, this.now = rt, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Vx = [], this.dropped = 0
+         this.print = ZZ, this.now = fZ, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.ZC = [], this.dropped = 0
```

#### 16. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L124)

```diff
-         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${tt} (the last line here: the rest go to bloxdDebug.save())` : tt)
+         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ZZ} (the last line here: the rest go to bloxdDebug.save())` : ZZ)
```

#### 17. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L130)

```diff
-         this.Vx.push(`${new Date(Date.now()).toISOString()} ${tt}`), this.Vx.length > 2e4 && (this.Vx.shift(), this.dropped++)
+         this.ZC.push(`${new Date(Date.now()).toISOString()} ${ZZ}`), this.ZC.length > 2e4 && (this.ZC.shift(), this.dropped++)
```

#### 18. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L133)

```diff
-         return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Vx].join("\n")
+         return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.ZC].join("\n")
```

#### 19. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L141)

```diff
-           (0, Nt.l)("render", tt)
+           (0, GZ.i)("render", ZZ)
```

#### 20. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L143)

```diff
-         (0, Nt.i)("render", (() => tt.dump())), Xt = tt
+         (0, GZ.g)("render", (() => ZZ.dump())), nZ = ZZ
```

#### 21. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L158)

```diff
-       return tt.length <= rt ? tt : `${tt.slice(0,rt)}... (${tt.length-rt} more characters)`
+       return ZZ.length <= fZ ? ZZ : `${ZZ.slice(0,fZ)}... (${ZZ.length-fZ} more characters)`
```

#### 22. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L162)

```diff
-       const gt = Kt.K.pendingCheck;
+       const pZ = hZ.Q.pendingCheck;
```

#### 23. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L169)

```diff
-           Kn: St,
+           PC: sZ,
```

#### 24. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L180)

```diff
-             kt = Math.min(16, tt.getParameter(Kt.j.MAX_VERTEX_ATTRIBS));
+             aZ = Math.min(16, ZZ.getParameter(hZ.n.MAX_VERTEX_ATTRIBS));
```

#### 25. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L182-L189` → after: `L182-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L182-L189) · [Before (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L182-L189)

```diff
-             if (!tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
-             const kt = tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
-               Nt = tt.getVertexAttribOffset(St, Kt.j.VERTEX_ATTRIB_ARRAY_POINTER),
-               gt = tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_STRIDE),
-               Lt = tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_SIZE),
-               Yt = tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_TYPE),
-               Dt = "VERTEX_ATTRIB_ARRAY_INTEGER" in tt && tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_INTEGER),
-               dt = "VERTEX_ATTRIB_ARRAY_DIVISOR" in tt ? tt.getVertexAttrib(St, Kt.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
+             if (!ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
+             const aZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
+               GZ = ZZ.getVertexAttribOffset(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_POINTER),
+               pZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_STRIDE),
+               yZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_SIZE),
+               rZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_TYPE),
+               NZ = "VERTEX_ATTRIB_ARRAY_INTEGER" in ZZ && ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_INTEGER),
+               gZ = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ZZ ? ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
```

#### 26. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L194)

```diff
-             }), rt.push(`@${St} buf#${(0,Kt.N)(kt)} +${Nt} stride ${gt} ${Lt}x0x${Yt.toString(16)}${Dt?" int":""} div ${dt}`)
+             }), fZ.push(`@${sZ} buf#${(0,hZ.T)(aZ)} +${GZ} stride ${pZ} ${yZ}x0x${rZ.toString(16)}${NZ?" int":""} div ${gZ}`)
```

#### 27. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L206-L208` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L206-L208) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L206-L208)

```diff
-             const kt = rt.get(Kt.d),
-               St = tt.getVertexAttrib(Kt.d, Kt.j.CURRENT_VERTEX_ATTRIB),
-               Nt = kt ? `+${kt.offset}` : St ? Array.from(St).slice(0, 3).join(",") : "?";
+             const aZ = fZ.get(hZ.e),
+               sZ = ZZ.getVertexAttrib(hZ.e, hZ.n.CURRENT_VERTEX_ATTRIB),
+               GZ = aZ ? `+${aZ.offset}` : sZ ? Array.from(sZ).slice(0, 3).join(",") : "?";
```

#### 28. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L216)

```diff
-           for (const tt of [Kt.G, Kt.o]) {
+           for (const ZZ of [hZ.G, hZ.q]) {
```

#### 29. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L226-L227` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L226-L227) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L226-L227)

```diff
-             if (void 0 === Yt && gt.parts.size >= Kt.r) return;
-             const Dt = Math.min(St, Kt.C, Kt.v - (null !== Yt && void 0 !== Yt ? Yt : 0));
+             if (void 0 === rZ && pZ.parts.size >= hZ.t) return;
+             const NZ = Math.min(sZ, hZ.B, hZ.w - (null !== rZ && void 0 !== rZ ? rZ : 0));
```

#### 30. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L238)

```diff
-                     Kt.K.inProbe = !0;
+                     hZ.Q.inProbe = !0;
```

#### 31. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L243)

```diff
-                       Kt.K.inProbe = !1
+                       hZ.Q.inProbe = !1
```

#### 32. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L248)

```diff
-                     tt.drawArraysInstanced(Kt.j.POINTS, 0, 1, rt)
+                     ZZ.drawArraysInstanced(hZ.n.POINTS, 0, 1, fZ)
```

#### 33. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L254)

```diff
-               tt.drawArraysInstanced(Kt.j.POINTS, 0, 4, Dt)
+               ZZ.drawArraysInstanced(hZ.n.POINTS, 0, 4, NZ)
```

#### 34. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L257)

```diff
-             gt.parts.set(Nt, (null !== Yt && void 0 !== Yt ? Yt : 0) + Dt);
+             pZ.parts.set(GZ, (null !== rZ && void 0 !== rZ ? rZ : 0) + NZ);
```

#### 35. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L262)

```diff
-               Mt && (gt.fed.records++, Bt.some(((tt, Bt) => tt !== rt[Bt])) && (gt.fed.differing++, gt.fed.first.length < 8 && gt.fed.first.push(`part ${Nt} instance ${Wt}: fed ${Bt.map(At).join(" ")} buffer ${rt.map(At).join(" ")}`)));
+               vZ && (pZ.fed.records++, QZ.some(((ZZ, QZ) => ZZ !== fZ[QZ])) && (pZ.fed.differing++, pZ.fed.first.length < 8 && pZ.fed.first.push(`part ${GZ} instance ${qZ}: fed ${QZ.map(VZ).join(" ")} buffer ${fZ.map(VZ).join(" ")}`)));
```

#### 36. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L282)

```diff
-             if (Nt.parts.size >= Kt.r) return;
+             if (GZ.parts.size >= hZ.t) return;
```

#### 37. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L285)

```diff
-             let Lt = 6 * Kt.v;
+             let yZ = 6 * hZ.w;
```

#### 38. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L288)

```diff
-               const tt = Math.min(Mt, Lt, Math.max(6, 6 * Math.floor(Kt.v / St.length)));
+               const ZZ = Math.min(vZ, yZ, Math.max(6, 6 * Math.floor(hZ.w / sZ.length)));
```

#### 39. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L296)

```diff
-                 for (const [rt, Bt] of Yt) tt.drawArrays(Kt.j.POINTS, rt, Bt)
+                 for (const [fZ, QZ] of rZ) ZZ.drawArrays(hZ.n.POINTS, fZ, QZ)
```

#### 40. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L303)

```diff
-                 St = Tt(tt, kt, Kt.i, rt, Bt);
+                 sZ = PZ(ZZ, aZ, hZ.k, fZ, QZ);
```

#### 41. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L308)

```diff
-                 Nt.parts.set(St[Bt + 3], (null !== (nt = Nt.parts.get(St[Bt + 3])) && void 0 !== nt ? nt : 0) + (tt % 6 === 0 ? 1 : 0)), Nt.vertices.push({
+                 GZ.parts.set(sZ[QZ + 3], (null !== (CZ = GZ.parts.get(sZ[QZ + 3])) && void 0 !== CZ ? CZ : 0) + (ZZ % 6 === 0 ? 1 : 0)), GZ.vertices.push({
```

#### 42. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L310)

```diff
-                   slot: Kt.h[tt % 6],
+                   slot: hZ.g[ZZ % 6],
```

#### 43. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L319)

```diff
-         wt(`decode probe failed on program ${(0,Kt.T)(Bt)}: ${String(dt)}`)
+         cZ(`decode probe failed on program ${(0,hZ.cb)(QZ)}: ${String(gZ)}`)
```

#### 44. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L325)

```diff
-       Bt.probe = null, Kt.K.inProbe = !0;
+       QZ.probe = null, hZ.Q.inProbe = !0;
```

#### 45. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L328)

```diff
-           return ct(tt, (0, Kt.Q)(rt.vertex), rt.fragment, Kt.y, `program ${(0,Kt.T)(rt)}'s twin`)
+           return LZ(ZZ, (0, hZ._)(fZ.vertex), fZ.fragment, hZ.A, `program ${(0,hZ.cb)(fZ)}'s twin`)
```

#### 46. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L331)

```diff
-         Kt.K.inProbe = !1
+         hZ.Q.inProbe = !1
```

#### 47. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L337)

```diff
-       const Nt = [tt.createShader(Kt.j.VERTEX_SHADER), tt.createShader(Kt.j.FRAGMENT_SHADER)],
+       const GZ = [ZZ.createShader(hZ.n.VERTEX_SHADER), ZZ.createShader(hZ.n.FRAGMENT_SHADER)],
```

#### 48. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L342)

```diff
-       tt.transformFeedbackVaryings(gt, [kt], Kt.j.INTERLEAVED_ATTRIBS), tt.linkProgram(gt);
+       ZZ.transformFeedbackVaryings(pZ, [aZ], hZ.n.INTERLEAVED_ATTRIBS), ZZ.linkProgram(pZ);
```

#### 49. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L345)

```diff
-       return tt.getProgramParameter(gt, Kt.j.LINK_STATUS) ? gt : (wt(`decode probe: ${St} failed to link: ${Ot(null!==(Lt=tt.getProgramInfoLog(gt))&&void 0!==Lt?Lt:"",300)}`), tt.deleteProgram(gt), null)
+       return ZZ.getProgramParameter(pZ, hZ.n.LINK_STATUS) ? pZ : (cZ(`decode probe: ${sZ} failed to link: ${AZ(null!==(yZ=ZZ.getProgramInfoLog(pZ))&&void 0!==yZ?yZ:"",300)}`), ZZ.deleteProgram(pZ), null)
```

#### 50. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L349)

```diff
-       const kt = tt.getProgramParameter(rt, Kt.j.ACTIVE_UNIFORM_BLOCKS);
+       const aZ = ZZ.getProgramParameter(fZ, hZ.n.ACTIVE_UNIFORM_BLOCKS);
```

#### 51. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L352-L353` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L352-L353) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L352-L353)

```diff
-           St = null === kt ? Kt.j.INVALID_INDEX : tt.getUniformBlockIndex(Bt, kt);
-         St !== Kt.j.INVALID_INDEX && tt.uniformBlockBinding(Bt, St, tt.getActiveUniformBlockParameter(rt, Lt, Kt.j.UNIFORM_BLOCK_BINDING))
+           sZ = null === aZ ? hZ.n.INVALID_INDEX : ZZ.getUniformBlockIndex(QZ, aZ);
+         sZ !== hZ.n.INVALID_INDEX && ZZ.uniformBlockBinding(QZ, sZ, ZZ.getActiveUniformBlockParameter(fZ, yZ, hZ.n.UNIFORM_BLOCK_BINDING))
```

#### 52. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L355)

```diff
-       const St = tt.getParameter(Kt.j.CURRENT_PROGRAM);
+       const sZ = ZZ.getParameter(hZ.n.CURRENT_PROGRAM);
```

#### 53. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L357-L358` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L357-L358) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L357-L358)

```diff
-       const Nt = tt.getProgramParameter(rt, Kt.j.ACTIVE_UNIFORMS),
-         gt = tt.getActiveUniforms(rt, [...Array(Nt).keys()], Kt.j.UNIFORM_BLOCK_INDEX);
+       const GZ = ZZ.getProgramParameter(fZ, hZ.n.ACTIVE_UNIFORMS),
+         pZ = ZZ.getActiveUniforms(fZ, [...Array(GZ).keys()], hZ.n.UNIFORM_BLOCK_INDEX);
```

#### 54. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L364)

```diff
-           const gt = kt.size > 1 ? `${St}[${Nt}]` : kt.name,
+           const pZ = aZ.size > 1 ? `${sZ}[${GZ}]` : aZ.name,
```

#### 55. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L376) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L376)

```diff
-         case Kt.j.FLOAT:
+         case hZ.n.FLOAT:
```

#### 56. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L378)

```diff
-         case Kt.j.FLOAT_VEC2:
+         case hZ.n.FLOAT_VEC2:
```

#### 57. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L380) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L380)

```diff
-         case Kt.j.FLOAT_VEC3:
+         case hZ.n.FLOAT_VEC3:
```

#### 58. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L382) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L382)

```diff
-         case Kt.j.FLOAT_VEC4:
+         case hZ.n.FLOAT_VEC4:
```

#### 59. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L384)

```diff
-         case Kt.j.FLOAT_MAT3:
+         case hZ.n.FLOAT_MAT3:
```

#### 60. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L386) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L386)

```diff
-         case Kt.j.FLOAT_MAT4:
+         case hZ.n.FLOAT_MAT4:
```

#### 61. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L388)

```diff
-         case Kt.j.UNSIGNED_INT:
+         case hZ.n.UNSIGNED_INT:
```

#### 62. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L390)

```diff
-         case Kt.j.UNSIGNED_INT_VEC2:
+         case hZ.n.UNSIGNED_INT_VEC2:
```

#### 63. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L392) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L392)

```diff
-         case Kt.j.UNSIGNED_INT_VEC3:
+         case hZ.n.UNSIGNED_INT_VEC3:
```

#### 64. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L394)

```diff
-         case Kt.j.UNSIGNED_INT_VEC4:
+         case hZ.n.UNSIGNED_INT_VEC4:
```

#### 65. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L396)

```diff
-         case Kt.j.INT_VEC2:
+         case hZ.n.INT_VEC2:
```

#### 66. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L398)

```diff
-         case Kt.j.INT_VEC3:
+         case hZ.n.INT_VEC3:
```

#### 67. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L400` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L400) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L400)

```diff
-         case Kt.j.INT_VEC4:
+         case hZ.n.INT_VEC4:
```

#### 68. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L409-L413` → after: `L409-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L409-L413) · [Before (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L409-L413)

```diff
-       const Nt = tt.getParameter(Kt.j.CURRENT_PROGRAM),
-         gt = tt.getParameter(Kt.j.TRANSFORM_FEEDBACK_BINDING),
-         Lt = tt.getParameter(Kt.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
-         Yt = tt.getParameter(Kt.j.COPY_READ_BUFFER_BINDING),
-         Dt = tt.isEnabled(Kt.j.RASTERIZER_DISCARD),
+       const GZ = ZZ.getParameter(hZ.n.CURRENT_PROGRAM),
+         pZ = ZZ.getParameter(hZ.n.TRANSFORM_FEEDBACK_BINDING),
+         yZ = ZZ.getParameter(hZ.n.TRANSFORM_FEEDBACK_BUFFER_BINDING),
+         rZ = ZZ.getParameter(hZ.n.COPY_READ_BUFFER_BINDING),
+         NZ = ZZ.isEnabled(hZ.n.RASTERIZER_DISCARD),
```

#### 69. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L416)

```diff
-       Kt.K.inProbe = !0;
+       hZ.Q.inProbe = !0;
```

#### 70. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L419)

```diff
-         Nt !== Kt.j.NO_ERROR && wt(`GL error 0x${Nt.toString(16)} pending before the decode probe (the renderer's)`), tt.useProgram(rt), tt.bindTransformFeedback(Kt.j.TRANSFORM_FEEDBACK, dt), tt.bindBuffer(Kt.j.TRANSFORM_FEEDBACK_BUFFER, xt), tt.bufferData(Kt.j.TRANSFORM_FEEDBACK … [truncated]
+         GZ !== hZ.n.NO_ERROR && cZ(`GL error 0x${GZ.toString(16)} pending before the decode probe (the renderer's)`), ZZ.useProgram(fZ), ZZ.bindTransformFeedback(hZ.n.TRANSFORM_FEEDBACK, gZ), ZZ.bindBuffer(hZ.n.TRANSFORM_FEEDBACK_BUFFER, IZ), ZZ.bufferData(hZ.n.TRANSFORM_FEEDBACK … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L421)

```diff
-         if (gt !== Kt.j.NO_ERROR) return wt(`${St}: GL error 0x${gt.toString(16)} on the feedback draw`), null;
+         if (pZ !== hZ.n.NO_ERROR) return cZ(`${sZ}: GL error 0x${pZ.toString(16)} on the feedback draw`), null;
```

#### 72. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L423)

```diff
-         return tt.bindBuffer(Kt.j.COPY_READ_BUFFER, xt), tt.getBufferSubData(Kt.j.COPY_READ_BUFFER, 0, Lt), Lt
+         return ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, IZ), ZZ.getBufferSubData(hZ.n.COPY_READ_BUFFER, 0, yZ), yZ
```

#### 73. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L425)

```diff
-         Dt || tt.disable(Kt.j.RASTERIZER_DISCARD), tt.bindTransformFeedback(Kt.j.TRANSFORM_FEEDBACK, gt), tt.bindBuffer(Kt.j.TRANSFORM_FEEDBACK_BUFFER, Lt), tt.bindBuffer(Kt.j.COPY_READ_BUFFER, Yt), tt.deleteTransformFeedback(dt), tt.deleteBuffer(xt), tt.useProgram(Nt), Kt.K.inPr … [truncated]
+         NZ || ZZ.disable(hZ.n.RASTERIZER_DISCARD), ZZ.bindTransformFeedback(hZ.n.TRANSFORM_FEEDBACK, pZ), ZZ.bindBuffer(hZ.n.TRANSFORM_FEEDBACK_BUFFER, yZ), ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, rZ), ZZ.deleteTransformFeedback(gZ), ZZ.deleteBuffer(IZ), ZZ.useProgram(GZ), hZ.Q.inPr … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L430)

```diff
-       const St = tt.getParameter(Kt.j.COPY_READ_BUFFER_BINDING),
+       const sZ = ZZ.getParameter(hZ.n.COPY_READ_BUFFER_BINDING),
```

#### 75. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L432) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L432)

```diff
-       return tt.bindBuffer(Kt.j.COPY_READ_BUFFER, rt), tt.getBufferSubData(Kt.j.COPY_READ_BUFFER, Bt, Nt), tt.bindBuffer(Kt.j.COPY_READ_BUFFER, St), Nt
+       return ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, fZ), ZZ.getBufferSubData(hZ.n.COPY_READ_BUFFER, QZ, GZ), ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, sZ), GZ
```

#### 76. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L434)

```diff
-     const pt = `#version 300 es\nlayout(location = ${Kt.G}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
+     const EZ = `#version 300 es\nlayout(location = ${hZ.G}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
```

#### 77. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L439-L440)

```diff
-       const kt = tt.getProgramParameter(rt, Kt.j.ACTIVE_UNIFORMS),
-         St = tt.getParameter(Kt.j.ACTIVE_TEXTURE);
+       const aZ = ZZ.getProgramParameter(fZ, hZ.n.ACTIVE_UNIFORMS),
+         sZ = ZZ.getParameter(hZ.n.ACTIVE_TEXTURE);
```

#### 78. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L444)

```diff
-           if ((null === kt || void 0 === kt ? void 0 : kt.type) !== Kt.j.UNSIGNED_INT_SAMPLER_2D) continue;
+           if ((null === aZ || void 0 === aZ ? void 0 : aZ.type) !== hZ.n.UNSIGNED_INT_SAMPLER_2D) continue;
```

#### 79. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L448-L450` → after: `L448-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L448-L450) · [Before (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L448-L450)

```diff
-           tt.activeTexture(Kt.j.TEXTURE0 + gt);
-           const Lt = tt.getParameter(Kt.j.TEXTURE_BINDING_2D);
-           if (Lt && Kt.I.get(Lt) === Bt) return Lt
+           ZZ.activeTexture(hZ.n.TEXTURE0 + pZ);
+           const yZ = ZZ.getParameter(hZ.n.TEXTURE_BINDING_2D);
+           if (yZ && hZ.M.get(yZ) === QZ) return yZ
```

#### 80. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L460)

```diff
-         gt = tt.getParameter(Kt.j.READ_FRAMEBUFFER_BINDING),
+         pZ = ZZ.getParameter(hZ.n.READ_FRAMEBUFFER_BINDING),
```

#### 81. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L462)

```diff
-       tt.bindFramebuffer(Kt.j.READ_FRAMEBUFFER, Lt), tt.framebufferTexture2D(Kt.j.READ_FRAMEBUFFER, Kt.j.COLOR_ATTACHMENT0, Kt.j.TEXTURE_2D, rt, 0);
+       ZZ.bindFramebuffer(hZ.n.READ_FRAMEBUFFER, yZ), ZZ.framebufferTexture2D(hZ.n.READ_FRAMEBUFFER, hZ.n.COLOR_ATTACHMENT0, hZ.n.TEXTURE_2D, fZ, 0);
```

#### 82. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L469)

```diff
-           tt.readPixels(Lt, Math.floor(gt / Bt), Yt, 1, Kt.j.RGBA_INTEGER, Kt.j.UNSIGNED_INT, Nt.subarray(4 * rt, 4 * (rt + Yt))), rt += Yt
+           ZZ.readPixels(yZ, Math.floor(pZ / QZ), rZ, 1, hZ.n.RGBA_INTEGER, hZ.n.UNSIGNED_INT, GZ.subarray(4 * fZ, 4 * (fZ + rZ))), fZ += rZ
```

#### 83. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L472)

```diff
-         tt.bindFramebuffer(Kt.j.READ_FRAMEBUFFER, gt), tt.deleteFramebuffer(Lt)
+         ZZ.bindFramebuffer(hZ.n.READ_FRAMEBUFFER, pZ), ZZ.deleteFramebuffer(yZ)
```

#### 84. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L480)

```diff
-       for (let Yt = 0; Yt < rt.bytes.length; Yt += Kt.k) {
+       for (let rZ = 0; rZ < fZ.bytes.length; rZ += hZ.p) {
```

#### 85. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L482) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L482)

```diff
-         const tt = Math.min(Yt + Kt.k, rt.bytes.length);
+         const ZZ = Math.min(rZ + hZ.p, fZ.bytes.length);
```

#### 86. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L485)

```diff
-       const Nt = `${tt} ${rt.bytes.length} B cpu ${Wt(rt.bytes).toString(16)} gpu ${Wt(Bt).toString(16)}, ${St}/${kt} blocks differ${rt.missed?`, ${rt.missed} GPU-side writes uncopied`:""}`;
+       const GZ = `${ZZ} ${fZ.bytes.length} B cpu ${qZ(fZ.bytes).toString(16)} gpu ${qZ(QZ).toString(16)}, ${sZ}/${aZ} blocks differ${fZ.missed?`, ${fZ.missed} GPU-side writes uncopied`:""}`;
```

#### 87. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L501)

```diff
-       return ht([`${Nt}: ${gt} bytes differ`, ...Lt.map((tt => `  +${tt}: cpu ${ft(rt.bytes,tt)} | gpu ${ft(Bt,tt)}`))].join("\n")), `${Nt}: ${gt} bytes differ, first at ${Lt.join(", ")} (context in the saved file)`
+       return bZ([`${GZ}: ${pZ} bytes differ`, ...yZ.map((ZZ => `  +${ZZ}: cpu ${zZ(fZ.bytes,ZZ)} | gpu ${zZ(QZ,ZZ)}`))].join("\n")), `${GZ}: ${pZ} bytes differ, first at ${yZ.join(", ")} (context in the saved file)`
```

#### 88. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L505)

```diff
-       if (0 === tt.vertices.length) return void wt(`decode probe (${tt.reason}): no terrain draw probed (${tt.draws.length} seen)`);
+       if (0 === ZZ.vertices.length) return void cZ(`decode probe (${ZZ.reason}): no terrain draw probed (${ZZ.draws.length} seen)`);
```

#### 89. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L545)

```diff
-               Bt.byBand[Dt] = (null !== (St = Bt.byBand[Dt]) && void 0 !== St ? St : 0) + 1, Bt.first.length < it && Bt.first.push({
+               QZ.byBand[NZ] = (null !== (sZ = QZ.byBand[NZ]) && void 0 !== sZ ? sZ : 0) + 1, QZ.first.length < uZ && QZ.first.push({
```

#### 90. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L553)

```diff
-         Bt = rt.byDirection.map(((tt, rt) => tt ? `${gt[rt]} ${tt}` : "")).filter(Boolean).join(" "),
+         QZ = fZ.byDirection.map(((ZZ, fZ) => ZZ ? `${pZ[fZ]} ${ZZ}` : "")).filter(Boolean).join(" "),
```

#### 91. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L556)

```diff
-           return `${rt}: ${Bt}`
+           return `${fZ}: ${QZ}`
```

#### 92. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L558-L560` → after: `L558-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L558-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L558-L560) · [Before (L558-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L558-L560)

```diff
-       if (wt(`decode probe (${tt.reason}): ${rt.mismatches}/${rt.vertices} vertices differ from the CPU decode over ${tt.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (rt.mismatches ? ` by direction [${Bt}] diagonal [0: ${rt … [truncated]
-         wt(`decode probe input: ${tt.fed.differing}/${tt.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (tt.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (tt.fed.fa … [truncated]
-         for (const rt of tt.fed.first) wt(`  ${rt}`)
+       if (cZ(`decode probe (${ZZ.reason}): ${fZ.mismatches}/${fZ.vertices} vertices differ from the CPU decode over ${ZZ.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (fZ.mismatches ? ` by direction [${QZ}] diagonal [0: ${fZ … [truncated]
+         cZ(`decode probe input: ${ZZ.fed.differing}/${ZZ.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ZZ.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ZZ.fed.fa … [truncated]
+         for (const fZ of ZZ.fed.first) cZ(`  ${fZ}`)
```

#### 93. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L564)

```diff
-         wt(`  mismatch part ${St.group} r0 ${tt.toString(16)} r1 ${rt.toString(16)} r2 ${Bt.toString(16)} slot ${St.slot} (${gt[Lt(Bt)]}): expected ${St.expected.map(qt).join(",")} gpu ${St.gpu.map(qt).join(",")}`)
+         cZ(`  mismatch part ${sZ.group} r0 ${ZZ.toString(16)} r1 ${fZ.toString(16)} r2 ${QZ.toString(16)} slot ${sZ.slot} (${pZ[yZ(QZ)]}): expected ${sZ.expected.map(DZ).join(",")} gpu ${sZ.gpu.map(DZ).join(",")}`)
```

#### 94. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L566)

```diff
-       ht(`decode probe translations: ${[...rt.translations].map((tt=>{let[rt,Bt]=tt;return`${rt}: ${Bt.map(qt).join(",")}`})).join("; ")}`)
+       bZ(`decode probe translations: ${[...fZ.translations].map((ZZ=>{let[fZ,QZ]=ZZ;return`${fZ}: ${QZ.map(DZ).join(",")}`})).join("; ")}`)
```

#### 95. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L578)

```diff
-       return null !== Kt.K.pendingCheck ? Promise.resolve() : new Promise((rt => {
+       return null !== hZ.Q.pendingCheck ? Promise.resolve() : new Promise((fZ => {
```

#### 96. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L594)

```diff
-         Kt.K.pendingCheck = kt;
+         hZ.Q.pendingCheck = aZ;
```

#### 97. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L596` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L596) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L596)

```diff
-             Kt.K.pendingCheck = null;
+             hZ.Q.pendingCheck = null;
```

#### 98. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L599)

```diff
-                 wt(`draw ranges (${tt.reason}): ${tt.terrainDraws} terrain draws in the frame, the first ${tt.draws.length} here`);
+                 cZ(`draw ranges (${ZZ.reason}): ${ZZ.terrainDraws} terrain draws in the frame, the first ${ZZ.draws.length} here`);
```

#### 99. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L601)

```diff
-                   const tt = rt.Kn.slice(0, 8).map((tt => {
+                   const ZZ = fZ.PC.slice(0, 8).map((ZZ => {
```

#### 100. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L603)

```diff
-                       return `${rt}+${Bt}`
+                       return `${fZ}+${QZ}`
```

#### 101. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L605-L606` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L605-L606) · [Before (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L605-L606)

```diff
-                     Bt = rt.Kn.length > 8 ? ` (+${rt.Kn.length-8} ranges)` : "";
-                   wt(`  ${(0,Kt.T)(rt.program)} ${rt.program.terrain} ${rt.call} ${tt}${Bt} x${rt.instances}${rt.group>=0?` part ${rt.group} chunk ${rt.chunk}`:""} | ${rt.attributes.join(" | ")}`)
+                     QZ = fZ.PC.length > 8 ? ` (+${fZ.PC.length-8} ranges)` : "";
+                   cZ(`  ${(0,hZ.cb)(fZ.program)} ${fZ.program.terrain} ${fZ.call} ${ZZ}${QZ} x${fZ.instances}${fZ.group>=0?` part ${fZ.group} chunk ${fZ.chunk}`:""} | ${fZ.attributes.join(" | ")}`)
```

#### 102. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L622)

```diff
-                   const tt = Kt.U.get(kt);
+                   const ZZ = hZ.eb.get(aZ);
```

#### 103. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L624)

```diff
-                     rt.push(`${St.kind}#${(0,Kt.N)(kt)}: no CPU copy (${Kt.K.uncopied} pages over the copy budget)`);
+                     fZ.push(`${sZ.kind}#${(0,hZ.T)(aZ)}: no CPU copy (${hZ.Q.uncopied} pages over the copy budget)`);
```

#### 104. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L628) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L628)

```diff
-                     rt.push(ut(`buf#${tt.id}`, tt, Ft(Nt, St.buffer, 0, tt.bytes.length)));
+                     fZ.push(UZ(`buf#${ZZ.id}`, ZZ, dZ(GZ, sZ.buffer, 0, ZZ.bytes.length)));
```

#### 105. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L633)

```diff
-                   rt.push(ut(`tex#${tt.id} (${16===tt.texelBytes?"records":"light"})`, tt, gt))
+                   fZ.push(UZ(`tex#${ZZ.id} (${16===ZZ.texelBytes?"records":"light"})`, ZZ, pZ))
```

#### 106. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L635)

```diff
-                 for (const kt of rt) wt(`page readback ${kt}`)
+                 for (const aZ of fZ) cZ(`page readback ${aZ}`)
```

#### 107. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L638) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L638)

```diff
-               wt(`check failed: ${String(tt)}`)
+               cZ(`check failed: ${String(ZZ)}`)
```

#### 108. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L651)

```diff
-     var lt = Bt(7803);
+     var OZ = QZ(8090);
```

#### 109. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L687)

```diff
-         Nt = Bt ? Bt * kt : tt.byteLength - rt * kt;
+         GZ = QZ ? QZ * aZ : ZZ.byteLength - fZ * aZ;
```

#### 110. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L694-L707` → after: `L694-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L694-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L694-L707) · [Before (L694-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L694-L707)

```diff
-           case Kt.j.ARRAY_BUFFER:
-             return Kt.j.ARRAY_BUFFER_BINDING;
-           case Kt.j.ELEMENT_ARRAY_BUFFER:
-             return Kt.j.ELEMENT_ARRAY_BUFFER_BINDING;
-           case Kt.j.COPY_READ_BUFFER:
-             return Kt.j.COPY_READ_BUFFER_BINDING;
-           case Kt.j.COPY_WRITE_BUFFER:
-             return Kt.j.COPY_WRITE_BUFFER_BINDING;
-           case Kt.j.UNIFORM_BUFFER:
-             return Kt.j.UNIFORM_BUFFER_BINDING;
-           case Kt.j.PIXEL_UNPACK_BUFFER:
-             return Kt.j.PIXEL_UNPACK_BUFFER_BINDING;
-           case Kt.j.TRANSFORM_FEEDBACK_BUFFER:
-             return Kt.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
+           case hZ.n.ARRAY_BUFFER:
+             return hZ.n.ARRAY_BUFFER_BINDING;
+           case hZ.n.ELEMENT_ARRAY_BUFFER:
+             return hZ.n.ELEMENT_ARRAY_BUFFER_BINDING;
+           case hZ.n.COPY_READ_BUFFER:
+             return hZ.n.COPY_READ_BUFFER_BINDING;
+           case hZ.n.COPY_WRITE_BUFFER:
+             return hZ.n.COPY_WRITE_BUFFER_BINDING;
+           case hZ.n.UNIFORM_BUFFER:
+             return hZ.n.UNIFORM_BUFFER_BINDING;
+           case hZ.n.PIXEL_UNPACK_BUFFER:
+             return hZ.n.PIXEL_UNPACK_BUFFER_BINDING;
+           case hZ.n.TRANSFORM_FEEDBACK_BUFFER:
+             return hZ.n.TRANSFORM_FEEDBACK_BUFFER_BINDING;
```

#### 111. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L716-L717` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L716-L717) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L716-L717)

```diff
-       const rt = Kt.U.get(tt);
-       rt && (Kt.K.shadowBytes -= rt.bytes.length, Kt.U.delete(tt))
+       const fZ = hZ.eb.get(ZZ);
+       fZ && (hZ.Q.shadowBytes -= fZ.bytes.length, hZ.eb.delete(ZZ))
```

#### 112. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L724-L725` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L724-L725) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L724-L725)

```diff
-       Br(tt), Kt.K.shadowBytes + rt > Kt.H ? Kt.K.uncopied++ : (Kt.K.shadowBytes += rt, Kt.U.set(tt, {
-         id: (0, Kt.N)(tt),
+       ff(ZZ), hZ.Q.shadowBytes + fZ > hZ.K ? hZ.Q.uncopied++ : (hZ.Q.shadowBytes += fZ, hZ.eb.set(ZZ, {
+         id: (0, hZ.T)(ZZ),
```

#### 113. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L735) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L735)

```diff
-       for (const Bt of ["deleteBuffer", "deleteTexture"])(0, lt.f)(tt, Bt, (tt => function() {
+       for (const QZ of ["deleteBuffer", "deleteTexture"])(0, OZ.h)(ZZ, QZ, (ZZ => function() {
```

#### 114. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L739) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L739)

```diff
-       (0, lt.f)(tt, "shaderSource", (tt => function() {
+       (0, OZ.h)(ZZ, "shaderSource", (ZZ => function() {
```

#### 115. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L742)

```diff
-       })), (0, lt.f)(tt, "attachShader", (tt => function() {
+       })), (0, OZ.h)(ZZ, "attachShader", (ZZ => function() {
```

#### 116. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L745)

```diff
-           gt = null !== (rt = Ht.get(Nt)) && void 0 !== rt ? rt : [];
+           pZ = null !== (fZ = RZ.get(GZ)) && void 0 !== fZ ? fZ : [];
```

#### 117. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L747)

```diff
-       })), (0, lt.f)(tt, "linkProgram", (tt => function() {
+       })), (0, OZ.h)(ZZ, "linkProgram", (ZZ => function() {
```

#### 118. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L750)

```diff
-         return Kt.K.inProbe || function(tt, rt) {
+         return hZ.Q.inProbe || function(ZZ, fZ) {
```

#### 119. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L756) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L756)

```diff
-               It.lost < lt.b && (It.lost++, wt(`${rt}${"statusMessage"in tt?`: ${String(tt.statusMessage)}`:""}`))
+               lZ.lost < OZ.c && (lZ.lost++, cZ(`${fZ}${"statusMessage"in ZZ?`: ${String(ZZ.statusMessage)}`:""}`))
```

#### 120. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L759-L760` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L759-L760) · [Before (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L759-L760)

```diff
-           Kt.K.context ??= tt;
-           const Nt = null !== (Bt = Ht.get(rt)) && void 0 !== Bt ? Bt : [];
+           hZ.Q.context ??= ZZ;
+           const GZ = null !== (QZ = RZ.get(fZ)) && void 0 !== QZ ? QZ : [];
```

#### 121. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L765-L766` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L765-L766) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L765-L766)

```diff
-             const tt = null !== (Yt = et.get(dt)) && void 0 !== Yt ? Yt : "";
-             /\bgl_Position\b/.test(tt) ? gt = tt : Lt = tt
+             const ZZ = null !== (rZ = TZ.get(gZ)) && void 0 !== rZ ? rZ : "";
+             /\bgl_Position\b/.test(ZZ) ? pZ = ZZ : yZ = ZZ
```

#### 122. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L769-L770` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L769-L770) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L769-L770)

```diff
-             id: (0, Kt.N)(rt),
-             name: null !== (kt = null === (St = Kt.E.exec(gt)) || void 0 === St ? void 0 : St[1]) && void 0 !== kt ? kt : null,
+             id: (0, hZ.T)(fZ),
+             name: null !== (aZ = null === (sZ = hZ.D.exec(pZ)) || void 0 === sZ ? void 0 : sZ[1]) && void 0 !== aZ ? aZ : null,
```

#### 123. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L778)

```diff
-           if (vt.set(rt, Dt), Kt.O.push([rt, Dt]), null !== Dt.terrain) {
+           if (mZ.set(fZ, NZ), hZ.X.push([fZ, NZ]), null !== NZ.terrain) {
```

#### 124. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L781)

```diff
-               return null !== (Bt = tt.getShaderInfoLog(rt)) && void 0 !== Bt ? Bt : ""
+               return null !== (QZ = ZZ.getShaderInfoLog(fZ)) && void 0 !== QZ ? QZ : ""
```

#### 125. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L783) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L783)

```diff
-             rt.length > 0 && ht(`program ${(0,Kt.T)(Dt)} (${Dt.terrain}) shader logs:\n${Ot(rt.join("\n"))}`)
+             fZ.length > 0 && bZ(`program ${(0,hZ.cb)(NZ)} (${NZ.terrain}) shader logs:\n${AZ(fZ.join("\n"))}`)
```

#### 126. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L786) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L786)

```diff
-       })), (0, lt.f)(tt, "bufferData", (tt => function() {
+       })), (0, OZ.h)(ZZ, "bufferData", (ZZ => function() {
```

#### 127. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L789) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L789)

```diff
-         if (!Kt.K.inProbe) {
+         if (!hZ.Q.inProbe) {
```

#### 128. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L793` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L793) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L793)

```diff
-             const rt = "number" === typeof Bt[1] ? null : tr(Bt[1], null !== (Nt = Bt[3]) && void 0 !== Nt ? Nt : 0, null !== (gt = Bt[4]) && void 0 !== gt ? gt : 0);
+             const fZ = "number" === typeof QZ[1] ? null : BZ(QZ[1], null !== (GZ = QZ[3]) && void 0 !== GZ ? GZ : 0, null !== (pZ = QZ[4]) && void 0 !== pZ ? pZ : 0);
```

#### 129. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L795)

```diff
-             if (kr(tt, "number" === typeof Bt[1] ? Bt[1] : null !== (Lt = null === rt || void 0 === rt ? void 0 : rt.length) && void 0 !== Lt ? Lt : 0), rt) null === (Yt = Kt.U.get(tt)) || void 0 === Yt || Yt.bytes.set(rt)
+             if (Qf(ZZ, "number" === typeof QZ[1] ? QZ[1] : null !== (yZ = null === fZ || void 0 === fZ ? void 0 : fZ.length) && void 0 !== yZ ? yZ : 0), fZ) null === (rZ = hZ.eb.get(ZZ)) || void 0 === rZ || rZ.bytes.set(fZ)
```

#### 130. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L799)

```diff
-       })), (0, lt.f)(tt, "bufferSubData", (tt => function() {
+       })), (0, OZ.h)(ZZ, "bufferSubData", (ZZ => function() {
```

#### 131. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L802` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L802) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L802)

```diff
-         if (!Kt.K.inProbe) {
+         if (!hZ.Q.inProbe) {
```

#### 132. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L805-L806` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L805-L806) · [Before (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L805-L806)

```diff
-             rt = tt ? Kt.U.get(tt) : void 0,
-             kt = tr(Bt[2], null !== (Nt = Bt[3]) && void 0 !== Nt ? Nt : 0, null !== (gt = Bt[4]) && void 0 !== gt ? gt : 0);
+             fZ = ZZ ? hZ.eb.get(ZZ) : void 0,
+             aZ = BZ(QZ[2], null !== (GZ = QZ[3]) && void 0 !== GZ ? GZ : 0, null !== (pZ = QZ[4]) && void 0 !== pZ ? pZ : 0);
```

#### 133. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L813` → after: `L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L813) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L813)

```diff
-       })), rt && ((0, lt.f)(tt, "copyBufferSubData", (tt => function() {
+       })), fZ && ((0, OZ.h)(ZZ, "copyBufferSubData", (ZZ => function() {
```

#### 134. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L816-L817` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L816-L817) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L816-L817)

```diff
-         if (!Kt.K.inProbe) {
-           const [tt, rt, kt, St, Nt] = Bt, gt = rr(this, tt), Lt = rr(this, rt), Yt = gt ? Kt.U.get(gt) : void 0, Dt = Lt ? Kt.U.get(Lt) : void 0;
+         if (!hZ.Q.inProbe) {
+           const [ZZ, fZ, aZ, sZ, GZ] = QZ, pZ = Zf(this, ZZ), yZ = Zf(this, fZ), rZ = pZ ? hZ.eb.get(pZ) : void 0, NZ = yZ ? hZ.eb.get(yZ) : void 0;
```

#### 135. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L821)

```diff
-       })), (0, lt.f)(tt, "texStorage2D", (tt => function() {
+       })), (0, OZ.h)(ZZ, "texStorage2D", (ZZ => function() {
```

#### 136. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L825-L828` → after: `L825-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L825-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L825-L828) · [Before (L825-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L825-L828)

```diff
-         if (!Kt.K.inProbe && (Nt === Kt.j.RGBA32UI || Nt === Kt.j.RGBA16UI)) {
-           const tt = this.getParameter(Kt.j.TEXTURE_BINDING_2D),
-             rt = Nt === Kt.j.RGBA32UI ? 16 : 8;
-           tt && (Kt.I.set(tt, rt), kr(tt, gt * Lt * rt, gt, Lt, rt))
+         if (!hZ.Q.inProbe && (GZ === hZ.n.RGBA32UI || GZ === hZ.n.RGBA16UI)) {
+           const ZZ = this.getParameter(hZ.n.TEXTURE_BINDING_2D),
+             fZ = GZ === hZ.n.RGBA32UI ? 16 : 8;
+           ZZ && (hZ.M.set(ZZ, fZ), Qf(ZZ, pZ * yZ * fZ, pZ, yZ, fZ))
```

#### 137. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L831)

```diff
-       })), (0, lt.f)(tt, "texSubImage2D", (tt => function() {
+       })), (0, OZ.h)(ZZ, "texSubImage2D", (ZZ => function() {
```

#### 138. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L834` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L834) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L834)

```diff
-         return !Kt.K.inProbe && Bt.length >= 9 && Bt[0] === Kt.j.TEXTURE_2D && 0 === Bt[1] && function(tt, rt) {
+         return !hZ.Q.inProbe && QZ.length >= 9 && QZ[0] === hZ.n.TEXTURE_2D && 0 === QZ[1] && function(ZZ, fZ) {
```

#### 139. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L836-L837` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L836-L837) · [Before (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L836-L837)

```diff
-           const kt = tt.getParameter(Kt.j.TEXTURE_BINDING_2D),
-             St = kt ? Kt.U.get(kt) : void 0;
+           const aZ = ZZ.getParameter(hZ.n.TEXTURE_BINDING_2D),
+             sZ = aZ ? hZ.eb.get(aZ) : void 0;
```

#### 140. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L840` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L840) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L840)

```diff
-           let Dt = tr(rt[8], null !== (Bt = rt[9]) && void 0 !== Bt ? Bt : 0);
+           let NZ = BZ(fZ[8], null !== (QZ = fZ[9]) && void 0 !== QZ ? QZ : 0);
```

#### 141. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L842-L843` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L842-L843) · [Before (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L842-L843)

```diff
-             const Bt = rr(tt, Kt.j.PIXEL_UNPACK_BUFFER),
-               kt = Bt ? Kt.U.get(Bt) : void 0;
+             const QZ = Zf(ZZ, hZ.n.PIXEL_UNPACK_BUFFER),
+               aZ = QZ ? hZ.eb.get(QZ) : void 0;
```

#### 142. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L847-L849` → after: `L847-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L847-L849) · [Before (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L847-L849)

```diff
-           const dt = tt.getParameter(Kt.j.UNPACK_ROW_LENGTH) || Lt,
-             xt = tt.getParameter(Kt.j.UNPACK_SKIP_ROWS),
-             nt = tt.getParameter(Kt.j.UNPACK_SKIP_PIXELS),
+           const gZ = ZZ.getParameter(hZ.n.UNPACK_ROW_LENGTH) || yZ,
+             IZ = ZZ.getParameter(hZ.n.UNPACK_SKIP_ROWS),
+             CZ = ZZ.getParameter(hZ.n.UNPACK_SKIP_PIXELS),
```

#### 143. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L858) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L858)

```diff
-       })), (0, lt.f)(tt, "copyTexSubImage2D", (tt => function() {
+       })), (0, OZ.h)(ZZ, "copyTexSubImage2D", (ZZ => function() {
```

#### 144. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L860-L861` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L860-L861) · [Before (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L860-L861)

```diff
-         const St = Bt[0] === Kt.j.TEXTURE_2D ? this.getParameter(Kt.j.TEXTURE_BINDING_2D) : null,
-           Nt = St ? Kt.U.get(St) : void 0;
+         const sZ = QZ[0] === hZ.n.TEXTURE_2D ? this.getParameter(hZ.n.TEXTURE_BINDING_2D) : null,
+           GZ = sZ ? hZ.eb.get(sZ) : void 0;
```

#### 145. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L864) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L864)

```diff
-       for (const Bt of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, lt.f)(tt, Bt, (tt => function() {
+       for (const QZ of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, OZ.h)(ZZ, QZ, (ZZ => function() {
```

#### 146. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L867)

```diff
-         return Kt.K.inProbe || Yr(this, Bt, kt), Nt
+         return hZ.Q.inProbe || yf(this, QZ, aZ), GZ
```

#### 147. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L869) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L869)

```diff
-       (0, lt.f)(tt, "getExtension", (tt => function() {
+       (0, OZ.h)(ZZ, "getExtension", (ZZ => function() {
```

#### 148. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L884) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L884)

```diff
-               return Kt.K.inProbe || Yr(tt, St, Nt), Lt
+               return hZ.Q.inProbe || yf(ZZ, sZ, GZ), yZ
```

#### 149. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L892) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L892)

```diff
-       Rt[tt] += kt, Et < 32 && rt.bytes.length >= 1 << 20 && (Et++, ht(`upload ${tt} #${rt.id} +${Bt} ${kt} B`))
+       wZ[ZZ] += aZ, jZ < 32 && fZ.bytes.length >= 1 << 20 && (jZ++, bZ(`upload ${ZZ} #${fZ.id} +${QZ} ${aZ} B`))
```

#### 150. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L904-L905` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L904-L905) · [Before (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L904-L905)

```diff
-       const St = tt.getProgramParameter(rt, Kt.j.LINK_STATUS),
-         Nt = (null !== (kt = tt.getProgramInfoLog(rt)) && void 0 !== kt ? kt : "").trim();
+       const sZ = ZZ.getProgramParameter(fZ, hZ.n.LINK_STATUS),
+         GZ = (null !== (aZ = ZZ.getProgramInfoLog(fZ)) && void 0 !== aZ ? aZ : "").trim();
```

#### 151. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L907) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L907)

```diff
-       null === Bt.terrain && St || (wt(`program ${(0,Kt.T)(Bt)} ${null!==(gt=Bt.terrain)&&void 0!==gt?gt:"other"} link ${St?"ok":"FAILED"}${Nt?`: ${Ot(Nt,300)}`:""}`), Nt && ht(`program ${(0,Kt.T)(Bt)} link log:\n${Ot(Nt)}`))
+       null === QZ.terrain && sZ || (cZ(`program ${(0,hZ.cb)(QZ)} ${null!==(pZ=QZ.terrain)&&void 0!==pZ?pZ:"other"} link ${sZ?"ok":"FAILED"}${GZ?`: ${AZ(GZ,300)}`:""}`), GZ && bZ(`program ${(0,hZ.cb)(QZ)} link log:\n${AZ(GZ)}`))
```

#### 152. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L912` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L912) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L912)

```diff
-       const St = tt.getParameter(Kt.j.CURRENT_PROGRAM),
+       const sZ = ZZ.getParameter(hZ.n.CURRENT_PROGRAM),
```

#### 153. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L915) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L915)

```diff
-       const gt = null !== (kt = Nt.terrain) && void 0 !== kt ? kt : "other",
+       const pZ = null !== (aZ = GZ.terrain) && void 0 !== aZ ? aZ : "other",
```

#### 154. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L917)

```diff
-           Kn: Lt,
+           PC: yZ,
```

#### 155. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L923)

```diff
-                 Kn: [
+                 PC: [
```

#### 156. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L930` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L930) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L930)

```diff
-                 Kn: [
+                 PC: [
```

#### 157. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L936)

```diff
-                 Kn: [
+                 PC: [
```

#### 158. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L943)

```diff
-                 Kn: [
+                 PC: [
```

#### 159. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L955) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L955)

```diff
-                 Kn: Nt,
+                 PC: GZ,
```

#### 160. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L961` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L961) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L961)

```diff
-                 Kn: [], instances: 0
+                 PC: [], instances: 0
```

#### 161. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L965` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L965) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L965)

```diff
-         Dt = "inst" === Nt.terrain ? Yt : Lt.reduce(((tt, rt) => {
+         NZ = "inst" === GZ.terrain ? rZ : yZ.reduce(((ZZ, fZ) => {
```

#### 162. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L970` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L970) · [Before (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L970)

```diff
-       if (Kt.K.context = tt, !Nt.firstDraw) {
+       if (hZ.Q.context = ZZ, !GZ.firstDraw) {
```

#### 163. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L973)

```diff
-           const Bt = tt.getParameter(Kt.j.DEPTH_FUNC),
+           const QZ = ZZ.getParameter(hZ.n.DEPTH_FUNC),
```

#### 164. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L983) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L983)

```diff
-           if ("DRAW_FRAMEBUFFER" in tt && tt.getParameter(Kt.j.DRAW_FRAMEBUFFER_BINDING)) {
+           if ("DRAW_FRAMEBUFFER" in ZZ && ZZ.getParameter(hZ.n.DRAW_FRAMEBUFFER_BINDING)) {
```

#### 165. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L985)

```diff
-             St = rt.getFramebufferAttachmentParameter(Kt.j.DRAW_FRAMEBUFFER, Kt.j.DEPTH_ATTACHMENT, Kt.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(rt.getFramebufferAttachmentParameter(Kt.j.DRAW_FRAMEBUFFER,Kt.j.DEPTH_ATTACHMENT,Kt.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
+             sZ = fZ.getFramebufferAttachmentParameter(hZ.n.DRAW_FRAMEBUFFER, hZ.n.DEPTH_ATTACHMENT, hZ.n.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(fZ.getFramebufferAttachmentParameter(hZ.n.DRAW_FRAMEBUFFER,hZ.n.DEPTH_ATTACHMENT,hZ.n.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
```

#### 166. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L987-L988` → after: `L987-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L987-L988) · [Before (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L987-L988)

```diff
-           const Nt = tt.getParameter(Kt.j.DEPTH_CLEAR_VALUE);
-           return `depth ${null!==(rt=kt[Bt])&&void 0!==rt?rt:`0x${Bt.toString(16)}`} clear ${Nt}${516===Bt||518===Bt?" (reverse-Z)":""}, samples ${String(tt.getParameter(Kt.j.SAMPLES))}, ${St}`
+           const GZ = ZZ.getParameter(hZ.n.DEPTH_CLEAR_VALUE);
+           return `depth ${null!==(fZ=aZ[QZ])&&void 0!==fZ?fZ:`0x${QZ.toString(16)}`} clear ${GZ}${516===QZ||518===QZ?" (reverse-Z)":""}, samples ${String(ZZ.getParameter(hZ.n.SAMPLES))}, ${sZ}`
```

#### 167. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L991) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L991)

```diff
-         Bt !== Kt.j.NO_ERROR && It.gl < lt.b && (It.gl++, wt(`GL error 0x${Bt.toString(16)} after program ${(0,Kt.T)(Nt)}'s first terrain draw (${rt})`))
+         QZ !== hZ.n.NO_ERROR && lZ.gl < OZ.c && (lZ.gl++, cZ(`GL error 0x${QZ.toString(16)} after program ${(0,hZ.cb)(GZ)}'s first terrain draw (${fZ})`))
```

#### 168. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L993-L994` → after: `L993-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L993-L994) · [Before (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L993-L994)

```diff
-       const dt = Kt.K.pendingCheck;
-       null !== dt && (dt.terrainDraws++, dt.draws.length < lt.c && jt(tt, St, Nt, rt, Lt, Yt))
+       const gZ = hZ.Q.pendingCheck;
+       null !== gZ && (gZ.terrainDraws++, gZ.draws.length < OZ.d && WZ(ZZ, sZ, GZ, fZ, yZ, rZ))
```

#### 169. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L998-L999` → after: `L998-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L998-L999) · [Before (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L998-L999)

```diff
-     var xr = Bt(7088),
-       nr = Bt(7811);
+     var gf = QZ(7422),
+       If = QZ(8105);
```

#### 170. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1011` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1011) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1011)

```diff
-       Xr = !1,
+       of = !1,
```

#### 171. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1028-L1030` → after: `L1028-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1028-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1028-L1030) · [Before (L1028-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1028-L1030)

```diff
-       const Bt = null !== tt && void 0 !== tt ? tt : {},
-         kt = null !== rt && void 0 !== rt ? rt : Object.keys(Object.getPrototypeOf(Bt)).concat(Object.keys(Bt));
-       return [...new Set(kt)].filter((tt => "number" === typeof Bt[tt])).map((tt => `${tt} ${String(Bt[tt])}`)).join(", ")
+       const QZ = null !== ZZ && void 0 !== ZZ ? ZZ : {},
+         aZ = null !== fZ && void 0 !== fZ ? fZ : Object.keys(Object.getPrototypeOf(QZ)).concat(Object.keys(QZ));
+       return [...new Set(aZ)].filter((ZZ => "number" === typeof QZ[ZZ])).map((ZZ => `${ZZ} ${String(QZ[ZZ])}`)).join(", ")
```

#### 172. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1035` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1035) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1035)

```diff
-       const kt = null !== (Bt = rt.vertex) && void 0 !== Bt ? Bt : {};
+       const aZ = null !== (QZ = fZ.vertex) && void 0 !== QZ ? QZ : {};
```

#### 173. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1038-L1039` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1038-L1039) · [Before (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1038-L1039)

```diff
-         const Bt = String(null !== (St = kt.entryPoint) && void 0 !== St ? St : "");
-         if (Bt.startsWith("vs_packed") && Wr.set(tt, Bt), !Xr) {
+         const QZ = String(null !== (sZ = aZ.entryPoint) && void 0 !== sZ ? sZ : "");
+         if (QZ.startsWith("vs_packed") && uf.set(ZZ, QZ), !of) {
```

#### 174. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1041-L1045` → after: `L1041-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1041-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1041-L1045) · [Before (L1041-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1041-L1045)

```diff
-           Xr = !0;
-           const tt = null !== (Nt = rt.depthStencil) && void 0 !== Nt ? Nt : {},
-             kt = null !== (gt = rt.multisample) && void 0 !== gt ? gt : {},
-             St = String(null !== (Lt = tt.depthCompare) && void 0 !== Lt ? Lt : "");
-           wt(`WebGPU terrain pipeline ${Bt}: depth ${String(null!==(Yt=tt.format)&&void 0!==Yt?Yt:"none")} ${St}${St.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Dt=kt.count)&&void 0!==Dt?Dt:1)}`)
+           of = !0;
+           const ZZ = null !== (GZ = fZ.depthStencil) && void 0 !== GZ ? GZ : {},
+             aZ = null !== (pZ = fZ.multisample) && void 0 !== pZ ? pZ : {},
+             sZ = String(null !== (yZ = ZZ.depthCompare) && void 0 !== yZ ? yZ : "");
+           cZ(`WebGPU terrain pipeline ${QZ}: depth ${String(null!==(rZ=ZZ.format)&&void 0!==rZ?rZ:"none")} ${sZ}${sZ.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(NZ=aZ.count)&&void 0!==NZ?NZ:1)}`)
```

#### 175. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1051` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1051) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1051)

```diff
-       (0, lt.f)(tt, "setPipeline", (tt => function() {
+       (0, OZ.h)(ZZ, "setPipeline", (ZZ => function() {
```

#### 176. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1055` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1055) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1055)

```diff
-       for (const rt of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, lt.f)(tt, rt, (tt => function() {
+       for (const fZ of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, OZ.h)(ZZ, fZ, (ZZ => function() {
```

#### 177. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1065-L1066` → after: `L1065-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1065-L1066) · [Before (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1065-L1066)

```diff
-       (wr.draws++, "draw" === tt || "drawIndexed" === tt) && (wr.faces += Bt[0] * (null !== (kt = Bt[1]) && void 0 !== kt ? kt : 1) / 6);
-       if (null !== Qr && Qr.length < lt.c) {
+       (Jf.draws++, "draw" === ZZ || "drawIndexed" === ZZ) && (Jf.faces += QZ[0] * (null !== (aZ = QZ[1]) && void 0 !== aZ ? aZ : 1) / 6);
+       if (null !== nf && nf.length < OZ.d) {
```

#### 178. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1069)

```diff
-           return `${rt} ${String(null!==St&&void 0!==St?St:"instances"===rt?1:0)}`
+           return `${fZ} ${String(null!==sZ&&void 0!==sZ?sZ:"instances"===fZ?1:0)}`
```

#### 179. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1071` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1071) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1071)

```diff
-         Qr.push(`  ${rt} ${tt} ${kt.join(" ")}`)
+         nf.push(`  ${fZ} ${ZZ} ${aZ.join(" ")}`)
```

#### 180. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1077)

```diff
-       Mr = !0, (0, lt.f)(hr("GPU"), "requestAdapter", (tt => function() {
+       Kf = !0, (0, OZ.h)(bf("GPU"), "requestAdapter", (ZZ => function() {
```

#### 181. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1083-L1085` → after: `L1083-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1083-L1085) · [Before (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1083-L1085)

```diff
-             const Bt = null !== (rt = tt.info) && void 0 !== rt ? rt : {};
-             wt(`WebGPU adapter ${["vendor","architecture","device","description"].map((tt=>{var rt;return`${tt} "${String(null!==(rt=Bt[tt])&&void 0!==rt?rt:"")}"`})).join(" ")}${tt.isFallbackAdapter?" (fallback)":""}`), wt(`WebGPU adapter features ${Or(tt.features)}`), wt(`WebGP … [truncated]
-           }(tt) : wt(`WebGPU requestAdapter(${JSON.stringify(null!==(rt=Bt[0])&&void 0!==rt?rt:{})}) gave none`);
+             const QZ = null !== (fZ = ZZ.info) && void 0 !== fZ ? fZ : {};
+             cZ(`WebGPU adapter ${["vendor","architecture","device","description"].map((ZZ=>{var fZ;return`${ZZ} "${String(null!==(fZ=QZ[ZZ])&&void 0!==fZ?fZ:"")}"`})).join(" ")}${ZZ.isFallbackAdapter?" (fallback)":""}`), cZ(`WebGPU adapter features ${Af(ZZ.features)}`), cZ(`WebGP … [truncated]
+           }(ZZ) : cZ(`WebGPU requestAdapter(${JSON.stringify(null!==(fZ=QZ[0])&&void 0!==fZ?fZ:{})}) gave none`);
```

#### 182. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1088` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1088) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1088)

```diff
-       })), (0, lt.f)(hr("GPUAdapter"), "requestDevice", (tt => function() {
+       })), (0, OZ.h)(bf("GPUAdapter"), "requestDevice", (ZZ => function() {
```

#### 183. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1091-L1092` → after: `L1091-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1091-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1091-L1092) · [Before (L1091-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1091-L1092)

```diff
-           wt(`WebGPU device features ${Or(tt.features)}`), wt(`WebGPU device limits ${jr(tt.limits,Ur)}`), tt.addEventListener("uncapturederror", (tt => {
-             if (Kr.uncaptured < lt.b) {
+           cZ(`WebGPU device features ${Af(ZZ.features)}`), cZ(`WebGPU device limits ${Wf(ZZ.limits,Cf)}`), ZZ.addEventListener("uncapturederror", (ZZ => {
+             if (zf.uncaptured < OZ.c) {
```

#### 184. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1096` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1096) · [Before (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1096)

```diff
-               wt(`WebGPU uncaptured ${null!==(rt=null===St||void 0===St||null===(Bt=St.constructor)||void 0===Bt?void 0:Bt.name)&&void 0!==rt?rt:"error"}: ${Ot(String(null!==(kt=null===St||void 0===St?void 0:St.message)&&void 0!==kt?kt:""),600)}`)
+               cZ(`WebGPU uncaptured ${null!==(fZ=null===sZ||void 0===sZ||null===(QZ=sZ.constructor)||void 0===QZ?void 0:QZ.name)&&void 0!==fZ?fZ:"error"}: ${AZ(String(null!==(aZ=null===sZ||void 0===sZ?void 0:sZ.message)&&void 0!==aZ?aZ:""),600)}`)
```

#### 185. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1102) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1102)

```diff
-             wt(`WebGPU device lost (${String(tt.reason)}): ${Ot(String(null!==(rt=tt.message)&&void 0!==rt?rt:""),600)}`)
+             cZ(`WebGPU device lost (${String(ZZ.reason)}): ${AZ(String(null!==(fZ=ZZ.message)&&void 0!==fZ?fZ:""),600)}`)
```

#### 186. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1105) · [Before (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1105)

```diff
-           throw wt(`WebGPU requestDevice failed: ${String(tt)}`), tt
+           throw cZ(`WebGPU requestDevice failed: ${String(ZZ)}`), ZZ
```

#### 187. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1109` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1109) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1109)

```diff
-       (0, lt.f)(tt, "createShaderModule", (tt => function() {
+       (0, OZ.h)(ZZ, "createShaderModule", (ZZ => function() {
```

#### 188. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1121) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1121)

```diff
-               rt[String(Bt.type)] = (null !== (kt = rt[String(Bt.type)]) && void 0 !== kt ? kt : 0) + 1
+               fZ[String(QZ.type)] = (null !== (aZ = fZ[String(QZ.type)]) && void 0 !== aZ ? aZ : 0) + 1
```

#### 189. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1123-L1124` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1123-L1124) · [Before (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1123-L1124)

```diff
-             const St = tt.messages.map((tt => `${String(tt.type)} ${String(tt.lineNum)}:${String(tt.linePos)} ${String(tt.message)}`)).join("\n");
-             Kr.compile < lt.b && (Kr.compile++, wt(`WebGPU ${Bt?"terrain ":""}shader module compiled: ${JSON.stringify(rt)}${St?` first: ${Ot(St.split("\n")[0],300)}`:""}`)), St && ht(`WebGPU shader module messages:\n${Ot(St)}`)
+             const sZ = ZZ.messages.map((ZZ => `${String(ZZ.type)} ${String(ZZ.lineNum)}:${String(ZZ.linePos)} ${String(ZZ.message)}`)).join("\n");
+             zf.compile < OZ.c && (zf.compile++, cZ(`WebGPU ${QZ?"terrain ":""}shader module compiled: ${JSON.stringify(fZ)}${sZ?` first: ${AZ(sZ.split("\n")[0],300)}`:""}`)), sZ && bZ(`WebGPU shader module messages:\n${AZ(sZ)}`)
```

#### 190. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1126-L1127` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1127) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1127)

```diff
-         }(gt, String(null !== (rt = (null !== (Bt = St[0]) && void 0 !== Bt ? Bt : {}).code) && void 0 !== rt ? rt : "")), gt
-       })), (0, lt.f)(tt, "createRenderPipeline", (tt => function() {
+         }(pZ, String(null !== (fZ = (null !== (QZ = sZ[0]) && void 0 !== QZ ? QZ : {}).code) && void 0 !== fZ ? fZ : "")), pZ
+       })), (0, OZ.h)(ZZ, "createRenderPipeline", (ZZ => function() {
```

#### 191. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1130-L1131` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1130-L1131) · [Before (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1130-L1131)

```diff
-         return Pr(Nt, null !== (rt = kt[0]) && void 0 !== rt ? rt : {}), Nt
-       })), (0, lt.f)(tt, "createRenderPipelineAsync", (tt => function() {
+         return Sf(GZ, null !== (fZ = aZ[0]) && void 0 !== fZ ? fZ : {}), GZ
+       })), (0, OZ.h)(ZZ, "createRenderPipelineAsync", (ZZ => function() {
```

#### 192. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1135` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1135) · [Before (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1135)

```diff
-           return Pr(tt, null !== (rt = Bt[0]) && void 0 !== rt ? rt : {}), tt
+           return Sf(ZZ, null !== (fZ = QZ[0]) && void 0 !== fZ ? fZ : {}), ZZ
```

#### 193. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1140` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1140) · [Before (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1140)

```diff
-             if (Kr.rejected >= lt.b) return;
+             if (zf.rejected >= OZ.c) return;
```

#### 194. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1145-L1147` → after: `L1145-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1145-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1145-L1147) · [Before (L1145-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1145-L1147)

```diff
-             } = null !== rt && void 0 !== rt ? rt : {}, Lt = String(null !== (Bt = (null !== (kt = tt.vertex) && void 0 !== kt ? kt : {}).entryPoint) && void 0 !== Bt ? Bt : "");
-             wt(`WebGPU pipeline "${String(null!==(St=tt.label)&&void 0!==St?St:"")}" ${Lt} rejected (${String(null!==Nt&&void 0!==Nt?Nt:"no reason")}): ${Ot(String(null!==gt&&void 0!==gt?gt:rt),600)}`)
-           }(null !== (rt = Bt[0]) && void 0 !== rt ? rt : {}, tt), tt
+             } = null !== fZ && void 0 !== fZ ? fZ : {}, yZ = String(null !== (QZ = (null !== (aZ = ZZ.vertex) && void 0 !== aZ ? aZ : {}).entryPoint) && void 0 !== QZ ? QZ : "");
+             cZ(`WebGPU pipeline "${String(null!==(sZ=ZZ.label)&&void 0!==sZ?sZ:"")}" ${yZ} rejected (${String(null!==GZ&&void 0!==GZ?GZ:"no reason")}): ${AZ(String(null!==pZ&&void 0!==pZ?pZ:fZ),600)}`)
+           }(null !== (fZ = QZ[0]) && void 0 !== fZ ? fZ : {}, ZZ), ZZ
```

#### 195. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1149` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1149) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1149)

```diff
-       })), (0, lt.f)(hr("GPUCanvasContext"), "configure", (tt => function() {
+       })), (0, OZ.h)(bf("GPUCanvasContext"), "configure", (ZZ => function() {
```

#### 196. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1151)

```diff
-         const Nt = null !== (rt = kt[0]) && void 0 !== rt ? rt : {};
+         const GZ = null !== (fZ = aZ[0]) && void 0 !== fZ ? fZ : {};
```

#### 197. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1153)

```diff
-         Zr++ < 3 && wt(`WebGPU canvas ${String(Nt.format)} ${String(null!==(gt=Nt.colorSpace)&&void 0!==gt?gt:"srgb")} alpha ${String(null!==(Lt=Nt.alphaMode)&&void 0!==Lt?Lt:"opaque")}`);
+         hf++ < 3 && cZ(`WebGPU canvas ${String(GZ.format)} ${String(null!==(pZ=GZ.colorSpace)&&void 0!==pZ?pZ:"srgb")} alpha ${String(null!==(yZ=GZ.alphaMode)&&void 0!==yZ?yZ:"opaque")}`);
```

#### 198. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1165` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1165) · [Before (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1165)

```diff
-         ...xr.c
+         ...gf.b
```

#### 199. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1178` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1178) · [Before (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1178)

```diff
-         ...xr.c
+         ...gf.b
```

#### 200. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1180-L1182` → after: `L1180-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1180-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1180-L1182) · [Before (L1180-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1180-L1182)

```diff
-         faceCull: "0" === (0, Nt.m)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (tt = (0, Nt.m)("adrenoProbe")) && void 0 !== tt ? tt : ""
-       }), wt("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), ot || "undefined" === typeof window || (ot = !0, "undefined" !== typeof WebGL2RenderingContext && Sr(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
+         faceCull: "0" === (0, GZ.k)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (ZZ = (0, GZ.k)("adrenoProbe")) && void 0 !== ZZ ? ZZ : ""
+       }), cZ("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), FZ || "undefined" === typeof window || (FZ = !0, "undefined" !== typeof WebGL2RenderingContext && af(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
```

#### 201. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1189-L1191` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1189-L1191) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1189-L1191)

```diff
-       lr(), Cr = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== rt ? rt : null;
-       const kt = `, renderer param ${null!==(Bt=(0,Nt.m)("renderer"))&&void 0!==Bt?Bt:"none"}, faceCull ${"0"===Tr.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Tr.adrenoProbe||"none"}`;
-       wt(`${(0,nr.e)(tt)}${null===tt?"":kt}`)
+       Tf(), Pf = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.backend) && void 0 !== fZ ? fZ : null;
+       const aZ = `, renderer param ${null!==(QZ=(0,GZ.k)("renderer"))&&void 0!==QZ?QZ:"none"}, faceCull ${"0"===kf.faceCull?"off (whole parts)":"on"}, adrenoProbe ${kf.adrenoProbe||"none"}`;
+       cZ(`${(0,If.c)(ZZ)}${null===ZZ?"":aZ}`)
```

#### 202. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1196-L1197` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197) · [Before (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197)

```diff
-         rt = Hr(zr, yr, Fr).then((rt => Gr(`${Math.round((performance.now()-tt)/1e3)} s after playable${rt?"":", no terrain drawn yet"}`)));
-       (0, St.c)(wt, (async () => {
+         fZ = lf(Ff, Xf, df).then((fZ => jf(`${Math.round((performance.now()-ZZ)/1e3)} s after playable${fZ?"":", no terrain drawn yet"}`)));
+       (0, sZ.e)(cZ, (async () => {
```

#### 203. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1215-L1216` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1215-L1216) · [Before (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1215-L1216)

```diff
-       (ur = !0, wt(`renderer caps ${null!==(tt=Tr.caps)&&void 0!==tt?tt:"(not noted)"}; terrain fetch ${null!==(rt=Tr.fetch)&&void 0!==rt?rt:"(not noted)"}`), Tr.adrenoProbe) && wt(`adrenoProbe ${Tr.adrenoProbe} asked; in force (storage fetch only): ${null!==(Bt=Tr.probe)&&void 0 … [truncated]
-       const kt = Kt.K.context;
+       (Vf = !0, cZ(`renderer caps ${null!==(ZZ=kf.caps)&&void 0!==ZZ?ZZ:"(not noted)"}; terrain fetch ${null!==(fZ=kf.fetch)&&void 0!==fZ?fZ:"(not noted)"}`), kf.adrenoProbe) && cZ(`adrenoProbe ${kf.adrenoProbe} asked; in force (storage fetch only): ${null!==(QZ=kf.probe)&&void 0 … [truncated]
+       const aZ = hZ.Q.context;
```

#### 204. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1224` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1224) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1224)

```diff
-             Bt.push(`GL ${String(tt.getParameter(tt.VERSION))} | ${String(tt.getParameter(tt.SHADING_LANGUAGE_VERSION))} | ${String(tt.getParameter(tt.VENDOR))} / ${String(tt.getParameter(tt.RENDERER))}`), Bt.push(`GL unmasked ${St} / ${Nt}`);
+             QZ.push(`GL ${String(ZZ.getParameter(ZZ.VERSION))} | ${String(ZZ.getParameter(ZZ.SHADING_LANGUAGE_VERSION))} | ${String(ZZ.getParameter(ZZ.VENDOR))} / ${String(ZZ.getParameter(ZZ.RENDERER))}`), QZ.push(`GL unmasked ${sZ} / ${GZ}`);
```

#### 205. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1234) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1234)

```diff
-             "MAX_UNIFORM_BLOCK_SIZE" in tt && gt.push(["MAX_UNIFORM_BLOCK_SIZE", tt.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", tt.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", tt.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", tt.MAX_TRANSFORM_FEEDBACK_I … [truncated]
+             "MAX_UNIFORM_BLOCK_SIZE" in ZZ && pZ.push(["MAX_UNIFORM_BLOCK_SIZE", ZZ.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ZZ.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ZZ.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ZZ.MAX_TRANSFORM_FEEDBACK_I … [truncated]
```

#### 206. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1238` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1238) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1238)

```diff
-               return `${Bt} highp float ${kt?`${kt.rangeMin}/${kt.rangeMax}/${kt.precision}`:"?"} int ${St?`${St.rangeMin}/${St.rangeMax}/${St.precision}`:"?"}`
+               return `${QZ} highp float ${aZ?`${aZ.rangeMin}/${aZ.rangeMax}/${aZ.precision}`:"?"} int ${sZ?`${sZ.rangeMin}/${sZ.rangeMax}/${sZ.precision}`:"?"}`
```

#### 207. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1240) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1240)

```diff
-             Bt.push(`GL precision ${Lt(tt.VERTEX_SHADER,"VS")}, ${Lt(tt.FRAGMENT_SHADER,"FS")}`);
+             QZ.push(`GL precision ${yZ(ZZ.VERTEX_SHADER,"VS")}, ${yZ(ZZ.FRAGMENT_SHADER,"FS")}`);
```

#### 208. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1242` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1242) · [Before (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1242)

```diff
-             return Bt.push(`GL context ${JSON.stringify(Yt)} drawingBuffer ${tt.drawingBufferWidth}x${tt.drawingBufferHeight}${"drawingBufferFormat"in tt?` format 0x${Number(tt.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in tt?` ${String(tt.drawingBufferColo … [truncated]
+             return QZ.push(`GL context ${JSON.stringify(rZ)} drawingBuffer ${ZZ.drawingBufferWidth}x${ZZ.drawingBufferHeight}${"drawingBufferFormat"in ZZ?` format 0x${Number(ZZ.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ZZ?` ${String(ZZ.drawingBufferColo … [truncated]
```

#### 209. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1245` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1245) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1245)

```diff
-           if (!Kt.K.context) return;
+           if (!hZ.Q.context) return;
```

#### 210. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1248-L1249` → after: `L1248-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1248-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1248-L1249) · [Before (L1248-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1248-L1249)

```diff
-           for (const [Bt, kt] of Kt.O) !kt.gl.isContextLost() && kt.gl.isProgram(Bt) && (rt++, Lr(kt.gl, Bt, kt), null !== kt.terrain && tt++);
-           wt(`programs: ${rt} live of ${Kt.O.length} linked, ${tt} packed terrain; CPU page copies ${Math.round(Kt.K.shadowBytes/1048576)} MiB (${Kt.K.uncopied} over budget)`)
+           for (const [QZ, aZ] of hZ.X) !aZ.gl.isContextLost() && aZ.gl.isProgram(QZ) && (fZ++, pf(aZ.gl, QZ, aZ), null !== aZ.terrain && ZZ++);
+           cZ(`programs: ${fZ} live of ${hZ.X.length} linked, ${ZZ} packed terrain; CPU page copies ${Math.round(hZ.Q.shadowBytes/1048576)} MiB (${hZ.Q.uncopied} over budget)`)
```

#### 211. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1262` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1262) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1262)

```diff
-                 Qr = null, wt(`WebGPU draw ranges (${tt}): ${rt.length} terrain draws recorded in a second (first ${lt.c}; bundles replay without new ones)`);
+                 nf = null, cZ(`WebGPU draw ranges (${ZZ}): ${fZ.length} terrain draws recorded in a second (first ${OZ.d}; bundles replay without new ones)`);
```

#### 212. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1268` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1268) · [Before (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1268)

```diff
-             if (await (0, xr.h)(Tr, "slotCheck", ["1"], ar, sr), "1" === Tr.slotCheck) return void wt(`slot check: no answer in ${ar} ms (only the storage fetch has one; a later answer logs on its own)`);
+             if (await (0, gf.g)(kf, "slotCheck", ["1"], tf, Hf), "1" === kf.slotCheck) return void cZ(`slot check: no answer in ${tf} ms (only the storage fetch has one; a later answer logs on its own)`);
```

#### 213. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1271) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1271)

```diff
-         wt(`check (${tt}) done: bloxdDebug.save() downloads it all`)
+         cZ(`check (${ZZ}) done: bloxdDebug.save() downloads it all`)
```

#### 214. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1273` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1273) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1273)

```diff
-         wt(`check (${tt}) failed: ${String(rt)}`)
+         cZ(`check (${ZZ}) failed: ${String(fZ)}`)
```

#### 215. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1317-L1318` → after: `L1317-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1318) · [Before (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1318)

```diff
-       const St = "webgpu" === Cr ? [`terrain ${tt(rt.draws)} draws ${tt(rt.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((tt => Bt[tt].draws > 0)).map((rt => `${rt} ${tt(Bt[rt].draws)} draws ${tt(Bt[rt].faces)} faces a frame`));
-       wt(`${Ar} frames: ${St.join(", ")||"no draws"}; uploaded ${Math.round(kt.buffer/1024)} KiB to buffers, ${Math.round(kt.texture/1024)} KiB to data textures`), Ar = 0
+       const sZ = "webgpu" === Pf ? [`terrain ${ZZ(fZ.draws)} draws ${ZZ(fZ.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ZZ => QZ[ZZ].draws > 0)).map((fZ => `${fZ} ${ZZ(QZ[fZ].draws)} draws ${ZZ(QZ[fZ].faces)} faces a frame`));
+       cZ(`${Yf} frames: ${sZ.join(", ")||"no draws"}; uploaded ${Math.round(aZ.buffer/1024)} KiB to buffers, ${Math.round(aZ.texture/1024)} KiB to data textures`), Yf = 0
```

#### 216. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1321` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1321) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1321)

```diff
-   7794: (tt, rt, Bt) => {
+   8082: (ZZ, fZ, QZ) => {
```

#### 217. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1323-L1324` → after: `L1323-L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1323-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1323-L1325) · [Before (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1323-L1324)

```diff
-       C: () => Ut,
-       E: () => Wt,
+       A: () => sZ,
+       B: () => KZ,
+       D: () => qZ,
```

#### 218. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1329-L1330` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1328) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1329-L1330)

```diff
-       N: () => Ot,
-       O: () => Kt,
+       M: () => nZ,
```

#### 219. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1333-L1337` → after: `L1331-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1331-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1331-L1336) · [Before (L1333-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1333-L1337)

```diff
-       U: () => Zt,
-       d: () => Yt,
-       h: () => Dt,
-       i: () => dt,
-       j: () => kt,
+       X: () => hZ,
+       _: () => GZ,
+       cb: () => zZ,
+       e: () => rZ,
+       eb: () => oZ,
+       g: () => NZ,
```

#### 220. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1339-L1342` → after: `L1338-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1338-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1338-L1342) · [Before (L1339-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1339-L1342)

```diff
-       o: () => Lt,
-       r: () => xt,
-       v: () => nt,
-       y: () => St
+       n: () => aZ,
+       p: () => uZ,
+       q: () => yZ,
+       t: () => IZ,
+       w: () => CZ
```

#### 221. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1427` → after: `L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1427) · [Before (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1427)

```diff
-       return tt.replace(`\nvec3 ${St} = vec3(0);\n`, `\nout vec3 ${St};\n`)
+       return ZZ.replace(`\nvec3 ${sZ} = vec3(0);\n`, `\nout vec3 ${sZ};\n`)
```

#### 222. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1442) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1442)

```diff
-       return null === tt.name ? `#${tt.id}` : `#${tt.id} ${tt.name}`
+       return null === ZZ.name ? `#${ZZ.id}` : `#${ZZ.id} ${ZZ.name}`
```

#### 223. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1463` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1463) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1463)

```diff
-   7803: (tt, rt, Bt) => {
+   8090: (ZZ, fZ, QZ) => {
```

#### 224. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1468` → after: `L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1468) · [Before (L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1468)

```diff
-       f: () => Lt
+       h: () => yZ
```

#### 225. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1470) · [Before (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1470)

```diff
-     var kt = Bt(7806);
+     var aZ = QZ(8099);
```

#### 226. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1480` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1480) · [Before (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1480)

```diff
-         tt[rt] = Nt, (0, kt.k)(Nt, St)
+         ZZ[fZ] = GZ, (0, aZ.l)(GZ, sZ)
```

#### 227. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1484) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1484)

```diff
-   7811: (tt, rt, Bt) => {
+   8105: (ZZ, fZ, QZ) => {
```

#### 228. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1486` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1486) · [Before (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1486)

```diff
-       e: () => St
+       c: () => sZ
```

#### 229. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1488` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1488) · [Before (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1488)

```diff
-     var kt = Bt(6096);
+     var aZ = QZ(6322);
```

#### 230. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1492) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1492)

```diff
-       let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kt.e)();
+       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, aZ.c)();
```

#### 231. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1494-L1497` → after: `L1494-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1494-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderDebug.js#L1494-L1497) · [Before (L1494-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderDebug.js#L1494-L1497)

```diff
-       const St = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none",
-         Nt = null !== (rt = tt.featureLevel) && void 0 !== rt ? rt : tt.adapter ? "core" : "none",
-         gt = null === Bt ? "" : `, android_compat_webgpu_v1 ${Bt}`;
-       return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${St}, featureLevel ${Nt}${gt}`
+       const sZ = ZZ.adapter ? `${ZZ.adapter.vendor}/${ZZ.adapter.architecture}` : "none",
+         GZ = null !== (fZ = ZZ.featureLevel) && void 0 !== fZ ? fZ : ZZ.adapter ? "core" : "none",
+         pZ = null === QZ ? "" : `, android_compat_webgpu_v1 ${QZ}`;
+       return `backend ${ZZ.backend}: reason ${ZZ.reason}, source ${ZZ.source}, adapter ${sZ}, featureLevel ${GZ}${pZ}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 1. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   55388: (tt, rt, Bt) => {
+   55910: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L21` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21)

```diff
-     var kt = Bt(3299),
-       St = Bt(2421),
-       Nt = Bt(6064),
-       gt = Bt(824),
-       Lt = Bt(8095),
-       Yt = Bt(44362),
-       Dt = Bt(8087),
-       dt = Bt(41808),
-       xt = Bt(41968),
-       nt = Bt(41907),
-       Ut = Bt(44257),
-       Mt = Bt(1652);
-     var it = Bt(7088),
-       Wt = Bt(55397);
+     var aZ = QZ(3416),
+       sZ = QZ(2464),
+       GZ = QZ(42420),
+       pZ = QZ(796),
+       yZ = QZ(8385),
+       rZ = QZ(44893),
+       NZ = QZ(8383),
+       gZ = QZ(42254),
+       IZ = QZ(42445),
+       CZ = QZ(42371),
+       KZ = QZ(44739),
+       vZ = QZ(2275);
+     var uZ = QZ(7422),
+       qZ = QZ(55919);
```

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L32)

```diff
-         return void 0 === tt || tt === this.noted || rt - this.atMs < Bt ? null : (this.noted = tt, this.lines++, this.atMs = rt, `${this.label}: ${tt}`)
+         return void 0 === ZZ || ZZ === this.noted || fZ - this.atMs < QZ ? null : (this.noted = ZZ, this.lines++, this.atMs = fZ, `${this.label}: ${ZZ}`)
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L42)

```diff
-         return this.linkLinesLogged = kt + Bt.length, St > 0 ? [`gl link lines: ${St} not logged`, ...Nt] : Nt
+         return this.linkLinesLogged = aZ + QZ.length, sZ > 0 ? [`gl link lines: ${sZ} not logged`, ...GZ] : GZ
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49)

```diff
-             const [Bt, kt] = tt.split(":"), St = null !== (rt = ft.get(Bt.slice(-1))) && void 0 !== rt ? rt : "";
-             return `gl link failed: program row ${parseInt(Bt)}${St}, read ${kt} ms after issue`
+             const [QZ, aZ] = ZZ.split(":"), sZ = null !== (fZ = zZ.get(QZ.slice(-1))) && void 0 !== fZ ? fZ : "";
+             return `gl link failed: program row ${parseInt(QZ)}${sZ}, read ${aZ} ms after issue`
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L54)

```diff
-         return this.heldLogged || void 0 === tt ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${tt}`)
+         return this.heldLogged || void 0 === ZZ ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ZZ}`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L58)

```diff
-         return [St && `${St}; tab ${(0,Wt.e)(kt)}`, this.programUse.line(rt, Bt)].filter((tt => null !== tt))
+         return [sZ && `${sZ}; tab ${(0,qZ.g)(aZ)}`, this.programUse.line(fZ, QZ)].filter((ZZ => null !== ZZ))
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L61-L62) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L61-L62)

```diff
-     var Xt = Bt(7811),
-       Qt = Bt(13234);
+     var nZ = QZ(8105),
+       JZ = QZ(13473);
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L81)

```diff
-       return "first" === tt ? "the first frame" : "visibility" === tt ? "the first frame since the tab was hidden or shown" : "nested" === tt ? "inside another frame's call" : `${(0,Qt.b)(tt)} ms since the last frame's call${rt>0?` (${rt} animation frames skipped)`:""}`
+       return "first" === ZZ ? "the first frame" : "visibility" === ZZ ? "the first frame since the tab was hidden or shown" : "nested" === ZZ ? "inside another frame's call" : `${(0,JZ.c)(ZZ)} ms since the last frame's call${fZ>0?` (${fZ} animation frames skipped)`:""}`
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L94)

```diff
-         return this.used++, this.used === this.max ? `${tt}; ${this.unlogged}` : tt
+         return this.used++, this.used === this.max ? `${ZZ}; ${this.unlogged}` : ZZ
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L125-L126) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L125-L126)

```diff
-         gt = null === Bt ? "" : `, view +${Math.round(Bt)}`;
-       return `slow frame +${Math.round(tt.enteredMs)} (${function(tt){switch(tt.caller){case"animationFrame":return tt.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(tt)}, … [truncated]
+         pZ = null === QZ ? "" : `, view +${Math.round(QZ)}`;
+       return `slow frame +${Math.round(ZZ.enteredMs)} (${function(ZZ){switch(ZZ.caller){case"animationFrame":return ZZ.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(ZZ)}, … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L129)

```diff
-         return `; render split: sends ${(0,Qt.b)(tt.sendsUs/1e3)}, prep ${(0,Qt.b)(tt.prepUs/1e3)}, gl ${(0,Qt.b)(tt.drawUs/1e3)}, emit ${(0,Qt.b)(tt.emitUs/1e3)}, other ${(0,Qt.b)(rt/1e3)}`
+         return `; render split: sends ${(0,JZ.c)(ZZ.sendsUs/1e3)}, prep ${(0,JZ.c)(ZZ.prepUs/1e3)}, gl ${(0,JZ.c)(ZZ.drawUs/1e3)}, emit ${(0,JZ.c)(ZZ.emitUs/1e3)}, other ${(0,JZ.c)(fZ/1e3)}`
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L134)

```diff
-         return `; events split: read ${(0,Qt.b)(Bt)}, walk ${(0,Qt.b)(rt-tt.eventsReadMs)}, after ${(0,Qt.b)(tt.coreEndMs-rt)}`
+         return `; events split: read ${(0,JZ.c)(QZ)}, walk ${(0,JZ.c)(fZ-ZZ.eventsReadMs)}, after ${(0,JZ.c)(ZZ.coreEndMs-fZ)}`
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L155)

```diff
-       return `${Math.round(tt/1024)} KB`
+       return `${Math.round(ZZ/1024)} KB`
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L159-L160` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L159-L160) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L159-L160)

```diff
-       const rt = null === tt.draws ? "draws unread" : `${tt.draws} draws`;
-       if (null === tt.gl) return `${tt.kind} ${rt}, GL counts unread`;
+       const fZ = null === ZZ.draws ? "draws unread" : `${ZZ.draws} draws`;
+       if (null === ZZ.gl) return `${ZZ.kind} ${fZ}, GL counts unread`;
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L162)

```diff
-       return 0 === Bt.glCalls && null !== tt.draws && tt.draws > 0 ? `${tt.kind} ${rt}` : `${tt.kind} ${rt}, ${Bt.glCalls} GL calls, ${Bt.glBufferWrites} buffer writes ${yt(Bt.glBufferBytes)}, ${Bt.glTextureUploads} texture uploads ${yt(Bt.glTextureBytes)}, ${Bt.glPrograms} progr … [truncated]
+       return 0 === QZ.glCalls && null !== ZZ.draws && ZZ.draws > 0 ? `${ZZ.kind} ${fZ}` : `${ZZ.kind} ${fZ}, ${QZ.glCalls} GL calls, ${QZ.glBufferWrites} buffer writes ${XZ(QZ.glBufferBytes)}, ${QZ.glTextureUploads} texture uploads ${XZ(QZ.glTextureBytes)}, ${QZ.glPrograms} progr … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L182)

```diff
-           return `stalled frame +${Math.round(tt.enteredMs)} (${tt.kind}): ${St}, call ${(0,Qt.b)(tt.coreEndMs-tt.enteredMs)} ms; the ${Bt.length} frames before, oldest first: ${Nt}; itself: ${Ft(kt)}; ${function(tt){let rt=0,Bt=0;for(const kt of tt)rt+=kt.gpuTimed,Bt+=kt.gpuUs;r … [truncated]
+           return `stalled frame +${Math.round(ZZ.enteredMs)} (${ZZ.kind}): ${sZ}, call ${(0,JZ.c)(ZZ.coreEndMs-ZZ.enteredMs)} ms; the ${QZ.length} frames before, oldest first: ${GZ}; itself: ${dZ(aZ)}; ${function(ZZ){let fZ=0,QZ=0;for(const aZ of ZZ)fZ+=aZ.gpuTimed,QZ+=aZ.gpuUs;r … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L241)

```diff
-       return Bt >= 10 ? `${Math.round(Bt)}` : Bt.toFixed(1).replace(/\.0$/, "")
+       return QZ >= 10 ? `${Math.round(QZ)}` : QZ.toFixed(1).replace(/\.0$/, "")
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L245)

```diff
-       return `${(tt/rt/1024).toFixed(1)} KiB`
+       return `${(ZZ/fZ/1024).toFixed(1)} KiB`
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L262-L263` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L262-L263) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L262-L263)

```diff
-         kt = [`${Math.round(Bt)}s: ${tt.drawn} drawn (${(tt.drawn/Bt).toFixed(1)}/s), ${tt.paced} paced, ${tt.frames-tt.drawn-tt.paced} skipped`, `gap max ${Math.round(tt.gapMaxMs)} ms, ${tt.longGaps} over 50 ms`, `render cpu ${tt.drawn?(tt.renderUs/tt.drawn/1e3).toFixed(2):"-"}  … [truncated]
-       null !== rt.gpu && kt.push(`gpu ${rt.gpu.timed?(rt.gpu.us/rt.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${rt.gpu.timed} timed`);
+         aZ = [`${Math.round(QZ)}s: ${ZZ.drawn} drawn (${(ZZ.drawn/QZ).toFixed(1)}/s), ${ZZ.paced} paced, ${ZZ.frames-ZZ.drawn-ZZ.paced} skipped`, `gap max ${Math.round(ZZ.gapMaxMs)} ms, ${ZZ.longGaps} over 50 ms`, `render cpu ${ZZ.drawn?(ZZ.renderUs/ZZ.drawn/1e3).toFixed(2):"-"}  … [truncated]
+       null !== fZ.gpu && aZ.push(`gpu ${fZ.gpu.timed?(fZ.gpu.us/fZ.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${fZ.gpu.timed} timed`);
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L265)

```diff
-       kt.push(null === St ? "draws none yet" : `draws ${(0,Yt.c)(St)} (terrain ${St.terrainOpaque}+${St.terrainTransparent}, pack ${St.terrainPack}, meshes ${St.regular+St.thin+St.line+St.text} (${St.text} text, ${St.thin} thin, ${St.line} line), sky ${St.earthSky+St.skyMeshes},  … [truncated]
+       aZ.push(null === sZ ? "draws none yet" : `draws ${(0,rZ.c)(sZ)} (terrain ${sZ.terrainOpaque}+${sZ.terrainTransparent}, pack ${sZ.terrainPack}, meshes ${sZ.regular+sZ.thin+sZ.line+sZ.text} (${sZ.text} text, ${sZ.thin} thin, ${sZ.line} line), sky ${sZ.earthSky+sZ.skyMeshes},  … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L276)

```diff
-           gt.push(`${Yt} ${Vt(tt,Bt)}${void 0===Dt?"":` of ${Tt(rt,Bt)}`}`)
+           pZ.push(`${rZ} ${HZ(ZZ,QZ)}${void 0===NZ?"":` of ${PZ(fZ,QZ)}`}`)
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L278)

```diff
-         return `gl calls ${Vt(St,Bt)} a drawn frame (${gt.join(", ")}, other ${Vt(Nt,Bt)})`
+         return `gl calls ${HZ(sZ,QZ)} a drawn frame (${pZ.join(", ")}, other ${HZ(GZ,QZ)})`
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L281-L282` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L281-L282) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L281-L282)

```diff
-       const gt = null === rt.gpuBytesBefore ? "" : ` (${rt.gpuBytes>=rt.gpuBytesBefore?"+":"-"}${Ct(Math.abs(rt.gpuBytes-rt.gpuBytesBefore))})`;
-       return kt.push(`gpu mem ${Ct(rt.gpuBytes)} MiB${gt}`), kt.push(`pending ${rt.pending}`, "terrain " + (rt.terrainDrawn ? "drawn" : "not drawn yet")), rt.eventsUnlogged > 0 && kt.push(`${rt.eventsUnlogged} events unlogged`), kt.join("; ")
+       const pZ = null === fZ.gpuBytesBefore ? "" : ` (${fZ.gpuBytes>=fZ.gpuBytesBefore?"+":"-"}${iZ(Math.abs(fZ.gpuBytes-fZ.gpuBytesBefore))})`;
+       return aZ.push(`gpu mem ${iZ(fZ.gpuBytes)} MiB${pZ}`), aZ.push(`pending ${fZ.pending}`, "terrain " + (fZ.terrainDrawn ? "drawn" : "not drawn yet")), fZ.eventsUnlogged > 0 && aZ.push(`${fZ.eventsUnlogged} events unlogged`), aZ.join("; ")
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L289)

```diff
-         return this.logged >= 20 || this.seen.has(tt) ? (this.unlogged++, null) : (this.seen.add(tt), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${tt}` : tt)
+         return this.logged >= 20 || this.seen.has(ZZ) ? (this.unlogged++, null) : (this.seen.add(ZZ), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ZZ}` : ZZ)
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L298)

```diff
-       (0, Mt.l)("renderlite", tt)
+       (0, vZ.i)("renderlite", ZZ)
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L302)

```diff
-         this.frames = new st, this.slowFrames = new jt, this.stalls = new pt, this.decodeLines = 0, this.events = new qt, this.programLines = new Zt, this.compileSummary = new Kt("webgpu compiles"), this.hidden = new Wt.b, this.session = null, this.sampled = null, this.gpuTimed = … [truncated]
+         this.frames = new tZ, this.slowFrames = new WZ, this.stalls = new EZ, this.decodeLines = 0, this.events = new DZ, this.programLines = new oZ, this.compileSummary = new hZ("webgpu compiles"), this.hidden = new qZ.c, this.session = null, this.sampled = null, this.gpuTimed = … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L306)

```diff
-             return Bt < 20 && tt.width * tt.height * 4 < 1048576 ? null : `image decode ${null===tt.url?"bytes":null!==(rt=tt.url.split("?")[0].split("/").pop())&&void 0!==rt?rt:tt.url} ${tt.width}x${tt.height} (${Math.round(tt.bytes/1024)} KB PNG) +${Math.round(tt.startMs)}: cal … [truncated]
+             return QZ < 20 && ZZ.width * ZZ.height * 4 < 1048576 ? null : `image decode ${null===ZZ.url?"bytes":null!==(fZ=ZZ.url.split("?")[0].split("/").pop())&&void 0!==fZ?fZ:ZZ.url} ${ZZ.width}x${ZZ.height} (${Math.round(ZZ.bytes/1024)} KB PNG) +${Math.round(ZZ.startMs)}: cal … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L312)

```diff
-         }, this.kn = () => {
+         }, this.oC = () => {
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L315)

```diff
-             St = (0, xt.l)(),
+             sZ = (0, IZ.h)(),
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L325-L326` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L325-L326) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L325-L326)

```diff
-           const Dt = Bt.headerWord(Lt.Z.GpuTimed),
-             nt = Bt.headerWord(Lt.Z.GpuFrameUs),
+           const NZ = QZ.headerWord(yZ.fb.GpuTimed),
+             CZ = QZ.headerWord(yZ.fb.GpuFrameUs),
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L331)

```diff
-             Mt = (0, Yt.d)(St.api),
+             vZ = (0, rZ.g)(sZ.api),
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L334)

```diff
-           const Wt = null !== (tt = null === (rt = (0, dt.kb)((0, kt.x)())) || void 0 === rt ? void 0 : rt.Aq()) && void 0 !== tt ? tt : 0;
+           const qZ = null !== (ZZ = null === (fZ = (0, gZ.qb)((0, aZ.z)())) || void 0 === fZ ? void 0 : fZ.mY()) && void 0 !== ZZ ? ZZ : 0;
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L342-L343) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L342-L343)

```diff
-             pending: Bt.headerWord(Lt.Z.RenderPending),
-             terrainDrawn: 0 !== (Bt.headerWord(Lt.Z.LoadSteps) & Lt.pb.TerrainDrawn),
+             pending: QZ.headerWord(yZ.fb.RenderPending),
+             terrainDrawn: 0 !== (QZ.headerWord(yZ.fb.LoadSteps) & yZ.rb.TerrainDrawn),
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L347-L348` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L347-L348) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L347-L348)

```diff
-           void 0 !== (null === ft || void 0 === ft ? void 0 : ft.meshMaterials) && (zt(`mesh materials ${ft.meshMaterials}`), delete ft.meshMaterials), this.gpuBytes = Wt, this.windowStart = Nt
-         }, this.webGpu = "webgpu" === (null === tt || void 0 === tt ? void 0 : tt.backend), zt(`${(0,Xt.e)(tt)}; client ${St.m.client} (${St.m.reason})`), setInterval(this.kn, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Ut.r)(this.decoded)
+           void 0 !== (null === zZ || void 0 === zZ ? void 0 : zZ.meshMaterials) && (YZ(`mesh materials ${zZ.meshMaterials}`), delete zZ.meshMaterials), this.gpuBytes = qZ, this.windowStart = GZ
+         }, this.webGpu = "webgpu" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.backend), YZ(`${(0,nZ.c)(ZZ)}; client ${sZ.q.client} (${sZ.q.reason})`), setInterval(this.oC, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, KZ.r)(this.decoded)
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L355-L356` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L355-L356) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L355-L356)

```diff
-         const Nt = tt.headerWord(Lt.Z.RenderUs);
-         this.frames.frame(Bt.coreStartMs, rt, "drawn" === rt ? Nt : 0);
+         const GZ = ZZ.headerWord(yZ.fb.RenderUs);
+         this.frames.frame(QZ.coreStartMs, fZ, "drawn" === fZ ? GZ : 0);
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L365` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L365) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L365)

```diff
-             tickUs: tt.headerWord(Lt.Z.TickUs),
+             tickUs: ZZ.headerWord(yZ.fb.TickUs),
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L367)

```diff
-             ticks: tt.headerWord(Lt.Z.TicksRun),
+             ticks: ZZ.headerWord(yZ.fb.TicksRun),
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L369-L375` → after: `L369-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L369-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L369-L375) · [Before (L369-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L369-L375)

```diff
-             netUs: tt.headerWord(Lt.Z.NetDrainUs),
-             netKept: tt.headerWord(Lt.Z.NetInKept),
-             netStreak: tt.headerWord(Lt.Z.NetKeptStreak),
-             sendsUs: tt.headerWord(Lt.Z.RenderSendsUs),
-             prepUs: tt.headerWord(Lt.Z.RenderPrepUs),
-             drawUs: tt.headerWord(Lt.Z.RenderDrawUs),
-             emitUs: tt.headerWord(Lt.Z.RenderEmitUs),
+             netUs: ZZ.headerWord(yZ.fb.NetDrainUs),
+             netKept: ZZ.headerWord(yZ.fb.NetInKept),
+             netStreak: ZZ.headerWord(yZ.fb.NetKeptStreak),
+             sendsUs: ZZ.headerWord(yZ.fb.RenderSendsUs),
+             prepUs: ZZ.headerWord(yZ.fb.RenderPrepUs),
+             drawUs: ZZ.headerWord(yZ.fb.RenderDrawUs),
+             emitUs: ZZ.headerWord(yZ.fb.RenderEmitUs),
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L380) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L380)

```diff
-         const dt = (0, xt.l)(),
+         const gZ = (0, IZ.h)(),
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L385-L387` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L385-L387) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L385-L387)

```diff
-             census: !0 === (null === dt || void 0 === dt ? void 0 : dt.isCoreRunning) ? (0, Yt.d)(dt.api) : null,
-             gpuTimed: tt.headerWord(Lt.Z.GpuTimed),
-             gpuUs: tt.headerWord(Lt.Z.GpuFrameUs)
+             census: !0 === (null === gZ || void 0 === gZ ? void 0 : gZ.isCoreRunning) ? (0, rZ.g)(gZ.api) : null,
+             gpuTimed: ZZ.headerWord(yZ.fb.GpuTimed),
+             gpuUs: ZZ.headerWord(yZ.fb.GpuFrameUs)
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L398)

```diff
-           if (kt >= Lt.D.RenderDeviceLost && kt <= Lt.D.RenderSerialLinks) this.event(`render error ${(0,Dt.me)(kt)}${null!==(rt=null===(Bt=(0,nt.h)(kt,St))||void 0===Bt?void 0:Bt.words)&&void 0!==rt?rt:""} (detail ${St})`)
+           if (aZ >= yZ.H.RenderDeviceLost && aZ <= yZ.H.RenderSerialLinks) this.event(`render error ${(0,NZ.te)(aZ)}${null!==(fZ=null===(QZ=(0,CZ.i)(aZ,sZ))||void 0===QZ?void 0:QZ.words)&&void 0!==fZ?fZ:""} (detail ${sZ})`)
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L402)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${tt?"webgpu":"gl"} ${Bt}, losses ${rt}${void 0===kt?"":`: ${kt}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${ZZ?"webgpu":"gl"} ${QZ}, losses ${fZ}${void 0===aZ?"":`: ${aZ}`}`)
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L406-L407` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L406-L407) · [Before (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L406-L407)

```diff
-           St = 3 === (null === kt || void 0 === kt ? void 0 : kt.length) ? `vertex arrays ${kt[0]}, keyed draws peak ${kt[1]} (sweep floor ${kt[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${tt?"in game":"at home"}: ${St}, render distance ${null!==Bt&&void 0!==Bt?Bt:"none"}`)
+           sZ = 3 === (null === aZ || void 0 === aZ ? void 0 : aZ.length) ? `vertex arrays ${aZ[0]}, keyed draws peak ${aZ[1]} (sweep floor ${aZ[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${ZZ?"in game":"at home"}: ${sZ}, render distance ${null!==QZ&&void 0!==QZ?QZ:"none"}`)
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L417)

```diff
-           return `first view playable at ${rt} ms, ${null===Bt?"player never bound":`${Math.round(Bt)} ms since the player was bound`}, ${null!==St?`by the ${St.backstop} backstop, ${St.cause}`:kt?"drawn whole":"no renderer"}`
+           return `first view playable at ${fZ} ms, ${null===QZ?"player never bound":`${Math.round(QZ)} ms since the player was bound`}, ${null!==sZ?`by the ${sZ.backstop} backstop, ${sZ.cause}`:aZ?"drawn whole":"no renderer"}`
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L426-L428` → after: `L426-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L426-L428) · [Before (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L426-L428)

```diff
-         const St = null !== kt && 0 !== kt.lastError ? `, last error ${(0,Dt.me)(kt.lastError)} (detail ${kt.lastErrorDetail})` : "",
-           Nt = Bt instanceof Error ? `${Bt.name}: ${Bt.message}` : null === Bt || void 0 === Bt ? "" : String(Bt);
-         this.event(`core stopped at ${rt}${St}${Nt&&`: ${Nt}`}`)
+         const sZ = null !== aZ && 0 !== aZ.lastError ? `, last error ${(0,NZ.te)(aZ.lastError)} (detail ${aZ.lastErrorDetail})` : "",
+           GZ = QZ instanceof Error ? `${QZ.name}: ${QZ.message}` : null === QZ || void 0 === QZ ? "" : String(QZ);
+         this.event(`core stopped at ${fZ}${sZ}${GZ&&`: ${GZ}`}`)
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L437-L438` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L437-L438) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L437-L438)

```diff
-           Bt = (0, xt.l)();
-         this.censusAtStart = null === rt || rt.isStopped || !0 !== (null === Bt || void 0 === Bt ? void 0 : Bt.isCoreRunning) ? null : (0, Yt.d)(Bt.api), null === rt || rt.isStopped ? this.sampled = null : (this.sampled = rt, this.gpuTimed = rt.headerWord(Lt.Z.GpuTimed), this.gpu … [truncated]
+           QZ = (0, IZ.h)();
+         this.censusAtStart = null === fZ || fZ.isStopped || !0 !== (null === QZ || void 0 === QZ ? void 0 : QZ.isCoreRunning) ? null : (0, rZ.g)(QZ.api), null === fZ || fZ.isStopped ? this.sampled = null : (this.sampled = fZ, this.gpuTimed = fZ.headerWord(yZ.fb.GpuTimed), this.gp … [truncated]
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L450-L451` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L450-L451) · [Before (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L450-L451)

```diff
-           const tt = (0, Nt.j)();
-           zt(`prejoin ${rt.prejoin}${null===tt?"":`; ${tt}`}`)
+           const ZZ = (0, GZ.f)();
+           YZ(`prejoin ${fZ.prejoin}${null===ZZ?"":`; ${ZZ}`}`)
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L453)

```diff
-         void 0 !== (null === rt || void 0 === rt ? void 0 : rt.underwaterPrewarm) && rt.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = rt.underwaterPrewarm, zt(`underwater ${rt.underwaterPrewarm}`))
+         void 0 !== (null === fZ || void 0 === fZ ? void 0 : fZ.underwaterPrewarm) && fZ.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = fZ.underwaterPrewarm, YZ(`underwater ${fZ.underwaterPrewarm}`))
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L458)

```diff
-         this.gridLogged || void 0 === rt || (this.gridLogged = !0, zt(`gl1 grid ${rt}`))
+         this.gridLogged || void 0 === fZ || (this.gridLogged = !0, YZ(`gl1 grid ${fZ}`))
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L465-L467` → after: `L465-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L465-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L465-L467) · [Before (L465-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L465-L467)

```diff
-           kt = (0, gt.A)(),
-           St = void 0 === (null === Bt || void 0 === Bt ? void 0 : Bt.parallelCompile) ? "" : `; parallel compile ${Bt.parallelCompile}`;
-         zt(`renderer gl ${kt?`${kt.vendor} / ${kt.renderer}`:"(not read)"}; terrain fetch ${null!==(tt=null===Bt||void 0===Bt?void 0:Bt.fetch)&&void 0!==tt?tt:"(not noted)"}${St}`), zt(`renderer caps ${null!==(rt=null===Bt||void 0===Bt?void 0:Bt.caps)&&void 0!==rt?rt:"(not noted) … [truncated]
+           aZ = (0, pZ.B)(),
+           sZ = void 0 === (null === QZ || void 0 === QZ ? void 0 : QZ.parallelCompile) ? "" : `; parallel compile ${QZ.parallelCompile}`;
+         YZ(`renderer gl ${aZ?`${aZ.vendor} / ${aZ.renderer}`:"(not read)"}; terrain fetch ${null!==(ZZ=null===QZ||void 0===QZ?void 0:QZ.fetch)&&void 0!==ZZ?ZZ:"(not noted)"}${sZ}`), YZ(`renderer caps ${null!==(fZ=null===QZ||void 0===QZ?void 0:QZ.caps)&&void 0!==fZ?fZ:"(not noted) … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L473)

```diff
-       return (0, it.f)(), ot ??= new lt(tt), ot
+       return (0, uZ.d)(), FZ ??= new OZ(ZZ), FZ
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L476)

```diff
-   7811: (tt, rt, Bt) => {
+   8105: (ZZ, fZ, QZ) => {
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L478)

```diff
-       e: () => St
+       c: () => sZ
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L480)

```diff
-     var kt = Bt(6096);
+     var aZ = QZ(6322);
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L484) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L484)

```diff
-       let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kt.e)();
+       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, aZ.c)();
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L486-L489` → after: `L486-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L486-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L486-L489) · [Before (L486-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L486-L489)

```diff
-       const St = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none",
-         Nt = null !== (rt = tt.featureLevel) && void 0 !== rt ? rt : tt.adapter ? "core" : "none",
-         gt = null === Bt ? "" : `, android_compat_webgpu_v1 ${Bt}`;
-       return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${St}, featureLevel ${Nt}${gt}`
+       const sZ = ZZ.adapter ? `${ZZ.adapter.vendor}/${ZZ.adapter.architecture}` : "none",
+         GZ = null !== (fZ = ZZ.featureLevel) && void 0 !== fZ ? fZ : ZZ.adapter ? "core" : "none",
+         pZ = null === QZ ? "" : `, android_compat_webgpu_v1 ${QZ}`;
+       return `backend ${ZZ.backend}: reason ${ZZ.reason}, source ${ZZ.source}, adapter ${sZ}, featureLevel ${GZ}${pZ}`
```

#### 58. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L492` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L492) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L492)

```diff
-   55397: (tt, rt, Bt) => {
+   55919: (ZZ, fZ, QZ) => {
```

#### 59. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L494)

```diff
-       return `hidden ${tt.changes} changes, ${Math.round(tt.hiddenMs)} ms`
+       return `hidden ${ZZ.changes} changes, ${Math.round(ZZ.hiddenMs)} ms`
```

#### 60. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L497-L498` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L497-L498) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L497-L498)

```diff
-       b: () => St,
-       e: () => kt
+       c: () => sZ,
+       g: () => aZ
```

#### 61. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L505)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = tt : this.hiddenSinceMs >= 0 && (this.hiddenMs += tt - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = ZZ : this.hiddenSinceMs >= 0 && (this.hiddenMs += ZZ - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 62. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L515)

```diff
-   44362: (tt, rt, Bt) => {
+   44893: (ZZ, fZ, QZ) => {
```

#### 63. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L518-L519` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L518-L519) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L518-L519)

```diff
-       d: () => Nt,
-       g: () => Lt
+       g: () => GZ,
+       k: () => yZ
```

#### 64. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L521-L522` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L521-L522) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L521-L522)

```diff
-     var kt = Bt(43977),
-       St = Bt(41968);
+     var aZ = QZ(44456),
+       sZ = QZ(42445);
```

#### 65. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L539-L540` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L539-L540) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L539-L540)

```diff
-       if (tt.queries.drawCensus() < kt.Ab.BYTES) return null;
-       const rt = tt.memoryData(tt.scratch(), kt.Ab.BYTES, 4, "the draw census");
+       if (ZZ.queries.drawCensus() < aZ.Bb.BYTES) return null;
+       const fZ = ZZ.memoryData(ZZ.scratch(), aZ.Bb.BYTES, 4, "the draw census");
```

#### 66. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L542-L567` → after: `L542-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L542-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L542-L567) · [Before (L542-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L542-L567)

```diff
-         terrainOpaque: kt.Ab.terrainOpaque(rt, 0),
-         terrainTransparent: kt.Ab.terrainTransparent(rt, 0),
-         terrainPack: kt.Ab.terrainPack(rt, 0),
-         earthSky: kt.Ab.earthSky(rt, 0),
-         skyMeshes: kt.Ab.skyMeshes(rt, 0),
-         regular: kt.Ab.regular(rt, 0),
-         thin: kt.Ab.thin(rt, 0),
-         line: kt.Ab.line(rt, 0),
-         text: kt.Ab.text(rt, 0),
-         particles: kt.Ab.particles(rt, 0),
-         terrainParts: kt.Ab.terrainParts(rt, 0),
-         terrainCompiling: kt.Ab.terrainCompiling(rt, 0),
-         ringCopiesMax: kt.Ab.ringCopiesMax(rt, 0),
-         ringBusyWrites: kt.Ab.ringBusyWrites(rt, 0),
-         glCalls: kt.Ab.glCalls(rt, 0),
-         glDraws: kt.Ab.glDraws(rt, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: aZ.Bb.terrainOpaque(fZ, 0),
+         terrainTransparent: aZ.Bb.terrainTransparent(fZ, 0),
+         terrainPack: aZ.Bb.terrainPack(fZ, 0),
+         earthSky: aZ.Bb.earthSky(fZ, 0),
+         skyMeshes: aZ.Bb.skyMeshes(fZ, 0),
+         regular: aZ.Bb.regular(fZ, 0),
+         thin: aZ.Bb.thin(fZ, 0),
+         line: aZ.Bb.line(fZ, 0),
+         text: aZ.Bb.text(fZ, 0),
+         particles: aZ.Bb.particles(fZ, 0),
+         terrainParts: aZ.Bb.terrainParts(fZ, 0),
+         terrainCompiling: aZ.Bb.terrainCompiling(fZ, 0),
+         ringCopiesMax: aZ.Bb.ringCopiesMax(fZ, 0),
+         ringBusyWrites: aZ.Bb.ringBusyWrites(fZ, 0),
+         glCalls: aZ.Bb.glCalls(fZ, 0),
+         glDraws: aZ.Bb.glDraws(fZ, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L587` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L587) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L587)

```diff
-       const tt = (0, St.l)();
+       const ZZ = (0, sZ.h)();
```

#### 68. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L605)

```diff
-           value: `${gt(rt)}`
+           value: `${pZ(fZ)}`
```

#### 69. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L608)

```diff
-           value: `${Bt} opaque / ${kt} transparent (${St} shader pack)`
+           value: `${QZ} opaque / ${aZ} transparent (${sZ} shader pack)`
```

#### 70. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L611)

```diff
-           value: `${Dt} / ${dt}`
+           value: `${NZ} / ${gZ}`
```

#### 71. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L614)

```diff
-           value: `${nt} / ${xt}`
+           value: `${CZ} / ${IZ}`
```

#### 72. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderLite.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderLite.js#L617)

```diff
-           value: `${Lt+Yt} / ${Ut}`
+           value: `${yZ+rZ} / ${KZ}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   55418: (tt, rt, Bt) => {
+   55942: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var kt = Bt(469),
-       St = Bt(6958),
-       Nt = Bt(1652),
-       gt = Bt(7088);
+     var aZ = QZ(475),
+       sZ = QZ(7283),
+       GZ = QZ(2275),
+       pZ = QZ(7422);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${tt}; ${Bt?`os ${Bt.os}, gpu ${null!==(St=Bt.gpuFamily)&&void 0!==St?St:"unknown"} ${null!==(Nt=Bt.gpuModel)&&void 0!==Nt?Nt:"unknown"}`:"device unknown"}, version ${kt.d}; ${rt}`
+       return `${ZZ}; ${QZ?`os ${QZ.os}, gpu ${null!==(sZ=QZ.gpuFamily)&&void 0!==sZ?sZ:"unknown"} ${null!==(GZ=QZ.gpuModel)&&void 0!==GZ?GZ:"unknown"}`:"device unknown"}, version ${aZ.d}; ${fZ}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const Bt = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== rt ? rt : "none";
+       const QZ = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.backend) && void 0 !== fZ ? fZ : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderProbe.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderProbe.js#L31)

```diff
-         const tt = (0, gt.f)();
+         const ZZ = (0, pZ.d)();
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, Nt.l)("renderprobe", `decode and particle probes not run: the renderer is ${Bt}, and they read WebGL2's draws`)
+         return void(0, GZ.i)("renderprobe", `decode and particle probes not run: the renderer is ${QZ}, and they read WebGL2's draws`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderProbe.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderProbe.js#L38)

```diff
-       const kt = (0, gt.f)();
+       const aZ = (0, pZ.d)();
```

#### 8. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44)

```diff
-         of Dt)(0, gt.h)(kt, xt, ["1", "pending"], Yt, Lt).then((tt => {
-         void 0 !== tt && (0, Nt.l)("renderprobe", dt(nt, tt, (0, St.d)(!1)))
+         of NZ)(0, pZ.g)(aZ, IZ, ["1", "pending"], rZ, yZ).then((ZZ => {
+         void 0 !== ZZ && (0, GZ.i)("renderprobe", gZ(CZ, ZZ, (0, sZ.d)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   65192: (tt, rt, Bt) => {
+   66022: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var kt = Bt(463),
-       St = Bt(3846),
-       Nt = Bt(54169);
+     var aZ = QZ(467),
+       sZ = QZ(3988),
+       GZ = QZ(54691);
```
