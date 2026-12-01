# Changed — Bundle Modifications Report (Part 012 / 168)

- **Updated at**: `2026-12-01T10:41 JST`
- **Part**: `12 / 168` (**416** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (qj933q.ae719458 → 2goem.1258214c · continued)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (4096 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 717. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5931` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5789) · [Before (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5931)

```diff
-       }(ss.jH.engine);
+       }(xx.yo.engine);
```

#### 718. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5936` → after: `L5794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5794) · [Before (L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5936)

```diff
-         const ws = El(ss.jH.Rm(), null !== (Qs = Ts.terrainByChunk) && void 0 !== Qs && Qs, bl(ss), Wl(ss));
+         const Kx = eJ(xx.yo.qL(), null !== (Hx = rx.terrainByChunk) && void 0 !== Hx && Hx, UJ(xx), qJ(xx));
```

#### 719. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5941-L5943` → after: `L5799-L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5799-L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5799-L5801) · [Before (L5941-L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5941-L5943)

```diff
-           } = Qs, Ks = null === fs.residual ? "not counted (?drawcalls=1)" : `${fs.residual>=0?"+":""}${fs.residual}`;
-           console.info(`${fs.backend} \xb7 ${Qs.dispatched.total} dispatched \xb7 ${fs.activeMeshes} active meshes \xb7 residual ${Ks}`), console.table(Qs.rows.slice(0, Ts));
-           const ls = ss.LA.RQs.length,
+           } = Hx, cx = null === Ox.residual ? "not counted (?drawcalls=1)" : `${Ox.residual>=0?"+":""}${Ox.residual}`;
+           console.info(`${Ox.backend} \xb7 ${Hx.dispatched.total} dispatched \xb7 ${Ox.activeMeshes} active meshes \xb7 residual ${cx}`), console.table(Hx.rows.slice(0, rx));
+           const Jx = xx.ON.gHx.length,
```

#### 720. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5945-L5946` → after: `L5803-L5804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5803-L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5803-L5804) · [Before (L5945-L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5945-L5946)

```diff
-           console.info([`terrain      ${ws.meshes} meshes \xb7 ${ws.chunkColumns} chunk columns \xb7 ${ws.octreeBlocks} octree blocks \xb7 max ${ws.maxMeshesPerOctreeBlock}/block \xb7 ${Fs} meshes/block`, `objectBlocks ${Ds.objectBlocks.draws} of ${ls} base meshes drawn \xb7 ${Ds … [truncated]
-         }(ss, ws, Rl(ss), null !== (fs = Ts.limit) && void 0 !== fs ? fs : 20), ws
+           console.info([`terrain      ${Kx.meshes} meshes \xb7 ${Kx.chunkColumns} chunk columns \xb7 ${Kx.octreeBlocks} octree blocks \xb7 max ${Kx.maxMeshesPerOctreeBlock}/block \xb7 ${tx} meshes/block`, `objectBlocks ${hx.objectBlocks.draws} of ${Jx} base meshes drawn \xb7 ${hx … [truncated]
+         }(xx, Kx, VJ(xx), null !== (Ox = rx.limit) && void 0 !== Ox ? Ox : 20), Kx
```

#### 721. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5955` → after: `L5813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5813) · [Before (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5955)

```diff
-             vs = null !== (Ts = null === (ws = ql(ss.jH.engine)) || void 0 === ws ? void 0 : ws.draws) && void 0 !== Ts ? Ts : 0;
+             Sx = null !== (rx = null === (Kx = mJ(xx.yo.engine)) || void 0 === Kx ? void 0 : Kx.draws) && void 0 !== rx ? rx : 0;
```

#### 722. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5957-L5958` → after: `L5815-L5816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5815-L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5815-L5816) · [Before (L5957-L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5957-L5958)

```diff
-             Fs++, Ds.add(Vl(ss.jH.Rm(), bl(ss), Wl(ss)).total), ls.add(Xl(ss));
-             const Qs = ql(ss.jH.engine);
+             tx++, hx.add(lJ(xx.yo.qL(), UJ(xx), qJ(xx)).total), Jx.add(LJ(xx));
+             const Hx = mJ(xx.yo.engine);
```

#### 723. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5970` → after: `L5828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5828) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5970)

```diff
-             0 === Ts.frames && console.warn(`drawCalls.watch(${Qs}) saw no frames - the tab was hidden or noa was paused. Nothing measured.`), console.info(`drawCalls.watch(${Qs}) over ${Ts.frames} frames on ${Ts.backend}`, Ts), fs(Ts)
+             0 === rx.frames && console.warn(`drawCalls.watch(${Hx}) saw no frames - the tab was hidden or noa was paused. Nothing measured.`), console.info(`drawCalls.watch(${Hx}) over ${rx.frames} frames on ${rx.backend}`, rx), Ox(rx)
```

#### 724. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5979` → after: `L5837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5837) · [Before (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5979)

```diff
-         } = El(ss.jH.Rm(), !1, bl(ss), Wl(ss)), {
+         } = eJ(xx.yo.qL(), !1, UJ(xx), qJ(xx)), {
```

#### 725. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5984` → after: `L5842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5842) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5984)

```diff
-         } = Rl(ss), Hs = null === (Qs = ss.jH.oO) || void 0 === Qs || null === (fs = Qs.terrain) || void 0 === fs ? void 0 : fs.drawStats(), as = null === (Ts = bl(ss)) || void 0 === Ts ? void 0 : Ts.drawStats(), Bs = Object.entries(ws.byGroup).map((ss => {
+         } = VJ(xx), ox = null === (Hx = xx.yo.Yj) || void 0 === Hx || null === (Ox = Hx.terrain) || void 0 === Ox ? void 0 : Ox.drawStats(), ix = null === (rx = UJ(xx)) || void 0 === rx ? void 0 : rx.drawStats(), Xx = Object.entries(Kx.byGroup).map((xx => {
```

#### 726. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5986` → after: `L5844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5844) · [Before (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5986)

```diff
-           return `${Qs}:${fs.total}`
+           return `${Hx}:${Ox.total}`
```

#### 727. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5993` → after: `L5851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5851) · [Before (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5993)

```diff
-           value: `${ws.total}`
+           value: `${Kx.total}`
```

#### 728. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5996` → after: `L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5854) · [Before (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L5996)

```diff
-           value: `${ws.opaque} / ${ws.alphaTest} / ${ws.transparent}`
+           value: `${Kx.opaque} / ${Kx.alphaTest} / ${Kx.transparent}`
```

#### 729. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6002` → after: `L5860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5860) · [Before (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6002)

```diff
-           value: `${Hs.drawn} of ${Hs.loaded} meshes (${ls})`
+           value: `${ox.drawn} of ${ox.loaded} meshes (${Jx})`
```

#### 730. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6005` → after: `L5863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5863) · [Before (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6005)

```diff
-           value: `${Ds.meshes} (${Ds.chunkColumns} chunks, ${Ds.octreeBlocks} blocks, max ${Ds.maxMeshesPerOctreeBlock})`
+           value: `${hx.meshes} (${hx.chunkColumns} chunks, ${hx.octreeBlocks} blocks, max ${hx.maxMeshesPerOctreeBlock})`
```

#### 731. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6008` → after: `L5866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5866) · [Before (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6008)

```diff
-           value: `${Ks.objectBlocks.draws} (${Ks.objectBlocks.instances} inst)`
+           value: `${cx.objectBlocks.draws} (${cx.objectBlocks.instances} inst)`
```

#### 732. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6011-L6012` → after: `L5869-L5870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5869-L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5869-L5870) · [Before (L6011-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6011-L6012)

```diff
-           value: `${Ks.entityParts.draws} / ${Ks.textPlanes.draws}`
-         }, ...as ? [{
+           value: `${cx.entityParts.draws} / ${cx.textPlanes.draws}`
+         }, ...ix ? [{
```

#### 733. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6014` → after: `L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5872) · [Before (L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6014)

```diff
-           value: `${as.drawn} draws of ${as.Vl} meshes (${ls})`
+           value: `${ix.drawn} draws of ${ix.UJ} meshes (${Jx})`
```

#### 734. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6017` → after: `L5875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5875) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6017)

```diff
-           value: `${Ks.sky.draws} / ${Ks.other.draws}`
+           value: `${cx.sky.draws} / ${cx.other.draws}`
```

#### 735. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6020` → after: `L5878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5878) · [Before (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6020)

```diff
-           value: `${Fs}`
+           value: `${tx}`
```

#### 736. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6023` → after: `L5881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5881) · [Before (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6023)

```diff
-           value: vs ? `${vs.lastFrameDraws} (${Us} residual)` : "- (?drawcalls=1)"
+           value: Sx ? `${Sx.lastFrameDraws} (${Dx} residual)` : "- (?drawcalls=1)"
```

#### 737. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6025-L6036` → after: `L5883-L5894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5883-L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5883-L5894) · [Before (L6025-L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6025-L6036)

```diff
-       }(ss), Qs && console.info(`Draw call counting on via ?${zl}=1; call drawCalls(), drawCalls.why() or drawCalls.watch(10).`)
-     }
-     var ol = fs(39640),
-       Sl = fs(40397),
-       sF = fs(39754),
-       QF = fs(40843),
-       fF = fs(40852),
-       TF = fs(39756),
-       wF = fs(40860),
-       DF = fs(40864),
-       KF = fs(39036);
-     var lF = fs(2536);
+       }(xx), Hx && console.info(`Draw call counting on via ?${pJ}=1; call drawCalls(), drawCalls.why() or drawCalls.watch(10).`)
+     }
+     var BJ = Ox(39989),
+       ZJ = Ox(40730),
+       gJ = Ox(40097),
+       CJ = Ox(41158),
+       kJ = Ox(41162),
+       yJ = Ox(40106),
+       vJ = Ox(41169),
+       xt = Ox(41173),
+       Ht = Ox(39413);
+     var Ot = Ox(2760);
```

#### 738. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6038` → after: `L5896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5896) · [Before (L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6038)

```diff
-     var vF = fs(40888);
+     var Kt = Ox(41185);
```

#### 739. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6041` → after: `L5899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5899) · [Before (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6041)

```diff
-       const Qs = ss.jH.Rm();
+       const Hx = xx.yo.qL();
```

#### 740. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6045-L6046` → after: `L5903-L5904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5903-L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5903-L5904) · [Before (L6045-L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6045-L6046)

```diff
-             YC: fs
-           } = ss, Ts = fs.hV(fs.names.mC), ws = fs.hV("lineToEntity");
+             kF: Ox
+           } = xx, rx = Ox.XV(Ox.names.uF), Kx = Ox.XV("lineToEntity");
```

#### 741. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6048-L6050` → after: `L5906-L5908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5906-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5906-L5908) · [Before (L6048-L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6048-L6050)

```diff
-             if (!(0, TF.chainSkipsSmoothing)(ss, Ds.aO)) continue;
-             const Ts = fs.MTs(Ds.tV);
-             null === (null === Ts || void 0 === Ts ? void 0 : Ts.lV) && (0, TF.meshOnScreen)(Ts.mesh, Qs) && (0, TF.catchUpSkippedSmoothing)(ss, Ds.aO)
+             if (!(0, yJ.chainSkipsSmoothing)(xx, hx.EI)) continue;
+             const rx = Ox.Irx(hx.zV);
+             null === (null === rx || void 0 === rx ? void 0 : rx.KV) && (0, yJ.meshOnScreen)(rx.mesh, Hx) && (0, yJ.catchUpSkippedSmoothing)(xx, hx.EI)
```

#### 742. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6052` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5910) · [Before (L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6052)

```diff
-           for (const Ds of ws)((0, TF.chainSkipsSmoothing)(ss, Ds.tV) || (0, TF.chainSkipsSmoothing)(ss, Ds._targetEId)) && (0, TF.meshOnScreen)(Ds._line, Qs) && ((0, TF.catchUpSkippedSmoothing)(ss, Ds.tV), (0, TF.catchUpSkippedSmoothing)(ss, Ds._targetEId), (0, vF.updateLineTran … [truncated]
+           for (const hx of Kx)((0, yJ.chainSkipsSmoothing)(xx, hx.zV) || (0, yJ.chainSkipsSmoothing)(xx, hx._targetEId)) && (0, yJ.meshOnScreen)(hx._line, Hx) && ((0, yJ.catchUpSkippedSmoothing)(xx, hx.zV), (0, yJ.catchUpSkippedSmoothing)(xx, hx._targetEId), (0, Kt.updateLineTran … [truncated]
```

#### 743. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6056-L6060` → after: `L5914-L5918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5914-L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5914-L5918) · [Before (L6056-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6056-L6060)

```diff
-     var HF = fs(39795),
-       aF = fs(1826),
-       BF = fs(39702),
-       OF = fs(2169),
-       AF = fs(35648);
+     var ct = Ox(40133),
+       Jt = Ox(2019),
+       tt = Ox(40045),
+       St = Ox(2336),
+       Dt = Ox(35895);
```

#### 744. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6064` → after: `L5922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5922) · [Before (L6064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6064)

```diff
-       ss.jH.ETs = ss => {
+       xx.yo.Erx = xx => {
```

#### 745. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6066` → after: `L5924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5924) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6066)

```diff
-         Qs && (0, Gs.G)(ss), (0, Ys.d)(ss), Qs && (0, Gs.p)(ss)
+         Hx && (0, zx.V)(xx), (0, qx.d)(xx), Hx && (0, zx.l)(xx)
```

#### 746. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6068` → after: `L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5926) · [Before (L6068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6068)

```diff
-         aG: OF.b.values
+         rY: St.b.values
```

#### 747. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6070` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5928) · [Before (L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6070)

```diff
-       let Ts = ss.ly;
+       let rx = xx.FA;
```

#### 748. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6072-L6073` → after: `L5930-L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5930-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5930-L5931) · [Before (L6072-L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6072-L6073)

```diff
-           const Qs = ss.bloxd.getBlockReach(ss.qm);
-           ss.ly === Ts && (ss.ly = Qs), Ts = Qs
+           const Hx = xx.bloxd.getBlockReach(xx.sL);
+           xx.FA === rx && (xx.FA = Hx), rx = Hx
```

#### 749. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6076-L6078` → after: `L5934-L5936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5934-L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5934-L5936) · [Before (L6076-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6076-L6078)

```diff
-           for (const fs of [kl.d, Zl, tl, Jl]) {
-             const Qs = ss.YC.YTs(fs(ss));
-             ss.YC.names[Qs] = Qs
+           for (const Ox of [aJ.c, zJ, FJ, uJ]) {
+             const Hx = xx.kF.Urx(Ox(xx));
+             xx.kF.names[Hx] = Hx
```

#### 750. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6082-L6084` → after: `L5940-L5942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5940-L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5940-L5942) · [Before (L6082-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6082-L6084)

```diff
-             const Qs = null !== (ss = Ms.k.jy.playerKilled > 1 ? 1 : void 0) && void 0 !== ss ? ss : 5;
-             (0, ms.sendColyMessage)(lF.eg, {
-               gK: Qs
+             const Hx = null !== (xx = Nx.j.aT.playerKilled > 1 ? 1 : void 0) && void 0 !== xx ? xx : 5;
+             (0, ex.sendColyMessage)(Ot.rg, {
+               Bc: Hx
```

#### 751. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6087` → after: `L5945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5945) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6087)

```diff
-           const Qs = fs(40895);
+           const Hx = Ox(41190);
```

#### 752. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6090` → after: `L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5948) · [Before (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6090)

```diff
-             if (Ts.default && (Ts = Ts.default), "function" !== typeof Ts) throw new Error(`components/${fs.replace(/^\.\//,"")} is under components/ but does not export a component factory - move it elsewhere`);
+             if (rx.default && (rx = rx.default), "function" !== typeof rx) throw new Error(`components/${Ox.replace(/^\.\//,"")} is under components/ but does not export a component factory - move it elsewhere`);
```

#### 753. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6092-L6093` → after: `L5950-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5950-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5950-L5951) · [Before (L6092-L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6092-L6093)

```diff
-               Ds = ss.YC.YTs(ws);
-             ss.YC.names[Ds] = Ds
+               hx = xx.kF.Urx(Kx);
+             xx.kF.names[hx] = hx
```

#### 754. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6096` → after: `L5954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5954) · [Before (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6096)

```diff
-             YC: Ts
+             kF: rx
```

#### 755. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6098-L6100` → after: `L5956-L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5956-L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5956-L5958) · [Before (L6098-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6098-L6100)

```diff
-           Ts.mTs = Ts.cTs("genericLifeform"), Ts.gTs = Ts.cTs("genericLifeformState");
-           const ws = Ts.cTs("uC");
-           Ts.bTs = ws, Ts.WTs = ss => {
+           rx.erx = rx.arx("genericLifeform"), rx.qrx = rx.arx("genericLifeformState");
+           const Kx = rx.arx("jF");
+           rx.Lrx = Kx, rx.Vrx = xx => {
```

#### 756. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6102-L6105` → after: `L5960-L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5960-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5960-L5963) · [Before (L6102-L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6102-L6105)

```diff
-             return null === (Qs = ws(ss)) || void 0 === Qs ? void 0 : Qs.uC
-           }, Ts.XTs = Ts.cTs("entityName"), Ts.RTs = Ts.cTs("humanoidMesh"), Ts.PTs = Ts.cTs("fourLeggedMesh"), Ts.oTs = Ts.cTs("proximityFade");
-           const Ds = Ts.cTs("movementInputs");
-           Ts.STs = () => Ds(ss.qm)
+             return null === (Hx = Kx(xx)) || void 0 === Hx ? void 0 : Hx.jF
+           }, rx.wrx = rx.arx("entityName"), rx.Brx = rx.arx("humanoidMesh"), rx.Zrx = rx.arx("fourLeggedMesh"), rx.grx = rx.arx("proximityFade");
+           const hx = rx.arx("movementInputs");
+           rx.Crx = () => hx(xx.sL)
```

#### 757. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6108` → after: `L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5966) · [Before (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6108)

```diff
-           ss.jH.KV.onCatchUpCulled = (Qs, fs) => {
+           xx.yo.rV.onCatchUpCulled = (Hx, Ox) => {
```

#### 758. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6111-L6113` → after: `L5969-L5971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5969-L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5969-L5971) · [Before (L6111-L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6111-L6113)

```diff
-               if ((0, TF.catchUpSkippedSmoothing)(ss, Qs), (null === (Ts = ss.YC.getState(Qs, ss.YC.names.ZH)) || void 0 === Ts ? void 0 : Ts._thinObjectId) === fs) return;
-               (0, wF.catchUpAutoRotate)(ss, Qs, fs), (0, ol.getCaughtUpMeshRotation)(ss, Qs), (0, sF.catchUpWalkingState)(ss, Qs), (0, QF.catchUpHumanoidPose)(ss, Qs), (0, fF.catchUpFourLeggedPose)(ss, Qs), null === (ws = ss.YC.getState(Qs, "animator")) || void 0 === ws || ws.cat … [truncated]
-               const Ds = ss.YC.mTs(Qs);
+               if ((0, yJ.catchUpSkippedSmoothing)(xx, Hx), (null === (rx = xx.kF.getState(Hx, xx.kF.names.Oi)) || void 0 === rx ? void 0 : rx._thinObjectId) === Ox) return;
+               (0, vJ.catchUpAutoRotate)(xx, Hx, Ox), (0, BJ.getCaughtUpMeshRotation)(xx, Hx), (0, gJ.catchUpWalkingState)(xx, Hx), (0, CJ.catchUpHumanoidPose)(xx, Hx), (0, kJ.catchUpFourLeggedPose)(xx, Hx), null === (Kx = xx.kF.getState(Hx, "animator")) || void 0 === Kx || Kx.cat … [truncated]
+               const hx = xx.kF.erx(Hx);
```

#### 759. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6119` → after: `L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5977) · [Before (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6119)

```diff
-           ss.jfs = Qs => 0 !== Qs && !ss.FH.mss(Qs), (0, WQ.c)(ss.jfs);
+           xx.POx = Hx => 0 !== Hx && !xx.Qo.Exx(Hx), (0, wH.h)(xx.POx);
```

#### 760. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6121` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5979) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6121)

```diff
-             YC: Qs
+             kF: Hx
```

#### 761. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6123-L6125` → after: `L5981-L5983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5981-L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5981-L5983) · [Before (L6123-L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6123-L6125)

```diff
-           Qs.fTs = Qs.cTs("movement"), Qs.GTs = Qs.cTs("moveState");
-           const fs = Qs.cTs("inventory");
-           Qs.jTs = fs, Qs.CTs = ss => {
+           Hx.Hrx = Hx.arx("movement"), Hx.Prx = Hx.arx("moveState");
+           const Ox = Hx.arx("inventory");
+           Hx.zrx = Ox, Hx.Wrx = xx => {
```

#### 762. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6128-L6129` → after: `L5986-L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5986-L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5986-L5987) · [Before (L6128-L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6128-L6129)

```diff
-           }, Qs.kTs = ss => fs(ss).opWrapper, Qs.hTs = Qs.ZTs("inventory")
-         }(ss), ss.dfs = (Qs, fs, Ts, ws) => ss.jfs(Qs) && (ss.FH.F_(Qs) || ss.tH.xfs(fs, Ts, ws)),
+           }, Hx.Yrx = xx => Ox(xx).opWrapper, Hx.Frx = Hx.urx("inventory")
+         }(xx), xx.bOx = (Hx, Ox, rx, Kx) => xx.POx(Hx) && (xx.Qo.r_(Hx) || xx.Ki.eOx(Ox, rx, Kx)),
```

#### 763. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6134` → after: `L5992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5992) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6134)

```diff
-             } = ss.jH,
+             } = xx.yo,
```

#### 764. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6136-L6137` → after: `L5994-L5995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5994-L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L5994-L5995) · [Before (L6136-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6136-L6137)

```diff
-             ws = new rl.b(Ts, (() => {
-               ss.jH.resize()
+             Kx = new dJ.e(rx, (() => {
+               xx.yo.resize()
```

#### 765. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6143-L6144` → after: `L6001-L6002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6001-L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6001-L6002) · [Before (L6143-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6143-L6144)

```diff
-             } = YK.d.get("clientEscMenuOptions");
-             Qs.style.imageRendering = (0, rl.Q)((0, rl.w)(Ds));
+             } = Ec.b.get("clientEscMenuOptions");
+             Hx.style.imageRendering = (0, dJ.R)((0, dJ.B)(hx));
```

#### 766. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6146` → after: `L6004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6004) · [Before (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6146)

```diff
-               const ss = (0, ul.c)(Ts, ws);
+               const xx = (0, GJ.d)(rx, Kx);
```

#### 767. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6150-L6151` → after: `L6008-L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6008-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6008-L6009) · [Before (L6150-L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6150-L6151)

```diff
-                   Qs.style.width = `${ss.width}px`, Qs.style.height = `${ss.height}px`
-                 } else(0, rl.f)(Qs, ss.grid);
+                   Hx.style.width = `${xx.width}px`, Hx.style.height = `${xx.height}px`
+                 } else(0, dJ.h)(Hx, xx.grid);
```

#### 768. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6155` → after: `L6013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6013) · [Before (L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6155)

```diff
-             ss.jH.resize = Ks, ss.container.Fk.hN = Ks, Ks()
+             xx.yo.resize = cx, xx.container.iG.cW = cx, cx()
```

#### 769. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6157-L6161` → after: `L6015-L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6015-L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6015-L6019) · [Before (L6157-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6157-L6161)

```diff
-           AF.e.onRelease((() => {
-             ss.jH.resize()
-           })), (0, pl.n)((() => {
-             ss.jH.resize()
-           })), Ds(), Ms.k.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
+           Dt.b.onRelease((() => {
+             xx.yo.resize()
+           })), (0, MJ.j)((() => {
+             xx.yo.resize()
+           })), hx(), Nx.j.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 770. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6164-L6174` → after: `L6022-L6032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6022-L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6022-L6032) · [Before (L6164-L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6164-L6174)

```diff
-         }(ss), (0, aF.k)(ss.inputs);
-       const ws = ss.jH.engine.getInfo();
-       (0, ps.seedGpuVendor)(ws.vendor), "webgl2" === (0, wl.c)() && (0, Il.E)(ws.vendor, ws.renderer), Pl(ss), (0, HF.K)(ss), null === (Qs = BF.d.noaReady) || void 0 === Qs || Qs.call(BF.d, ss)
-     }
-     var yF = fs(5750),
-       eF = fs(39716),
-       nF = fs(39710),
-       NF = fs(41044),
-       cF = fs(39700),
-       GF = fs(39722),
-       jF = fs(41138);
+         }(xx), (0, Jt.p)(xx.inputs);
+       const Kx = xx.yo.engine.getInfo();
+       (0, sx.seedGpuVendor)(Kx.vendor), "webgl2" === (0, vc.f)() && (0, bJ.G)(Kx.vendor, Kx.renderer), wJ(xx), (0, ct.F)(xx), null === (Hx = tt.b.noaReady) || void 0 === Hx || Hx.call(tt.b, xx)
+     }
+     var it = Ox(5773),
+       Xt = Ox(40061),
+       It = Ox(40054),
+       jt = Ox(41348),
+       Nt = Ox(40042),
+       At = Ox(40068),
+       ft = Ox(41437);
```

#### 771. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6176-L6177` → after: `L6034-L6035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6034-L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6034-L6035) · [Before (L6176-L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6176-L6177)

```diff
-     Ms.k.subscribe("noaTick", (() => {
-       Date.now() - CF > 9200 && ((0, ms.sendColyMessage)(lF.qg, (0, is.d)(), !0), CF = Date.now())
+     Nx.j.subscribe("noaTick", (() => {
+       Date.now() - Tt > 9200 && ((0, ex.sendColyMessage)(Ot.zg, (0, px.e)(), !0), Tt = Date.now())
```

#### 772. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6179-L6187` → after: `L6037-L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6037-L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6037-L6045) · [Before (L6179-L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6179-L6187)

```diff
-     var kF = fs(41186),
-       hF = fs(742),
-       ZF = fs(38428),
-       LF = fs(4248),
-       dF = fs(40130),
-       tF = fs(39139),
-       JF = fs(40211),
-       rF = fs(39604),
-       uF = fs(41192);
+     var Pt = Ox(41484),
+       zt = Ox(824),
+       Wt = Ox(38770),
+       Yt = Ox(4330),
+       Ft = Ox(40465),
+       ut = Ox(39521),
+       dt = Ox(40532),
+       Gt = Ox(39962),
+       bt = Ox(41493);
```

#### 773. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6190` → after: `L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6048) · [Before (L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6190)

```diff
-         this.tH = ss, this.seen = new WeakMap, this.lastToken = 0
+         this.Ki = xx, this.seen = new WeakMap, this.lastToken = 0
```

#### 774. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6193` → after: `L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6051) · [Before (L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6193)

```diff
-         const Ts = this.tH.AA.MA(ss, Qs, fs);
+         const rx = this.Ki.Lj.Vj(xx, Hx, Ox);
```

#### 775. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6199` → after: `L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6057) · [Before (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6199)

```diff
-             voxelVersion: Ts.WO,
+             voxelVersion: rx.aj,
```

#### 776. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6203` → after: `L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6061) · [Before (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6203)

```diff
-         return ws.voxelVersion !== Ts.WO && (ws.voxelVersion = Ts.WO, ws.token = ++this.lastToken), ws.token
+         return Kx.voxelVersion !== rx.aj && (Kx.voxelVersion = rx.aj, Kx.token = ++this.lastToken), Kx.token
```

#### 777. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6206-L6207` → after: `L6064-L6065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6064-L6065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6064-L6065) · [Before (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6206-L6207)

```diff
-         const vs = this.tH.AA;
-         (0, uF.d)(((ss, Qs, fs) => vs.MA(ss, Qs, fs)), 65535, ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs)
+         const Sx = this.Ki.Lj;
+         (0, bt.b)(((xx, Hx, Ox) => Sx.Vj(xx, Hx, Ox)), 65535, xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx)
```

#### 778. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6210-L6211` → after: `L6068-L6069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6068-L6069) · [Before (L6210-L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6210-L6211)

```diff
-         const Fs = Os.i.BH,
-           vs = this.tH.AA;
+         const tx = Ix.i.Ro,
+           Sx = this.Ki.Lj;
```

#### 779. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6214-L6215` → after: `L6072-L6073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6072-L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6072-L6073) · [Before (L6214-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6214-L6215)

```diff
-           const as = Hs * Fs,
-             Bs = Math.min(ws - as, Fs);
+           const ix = ox * tx,
+             Xx = Math.min(Kx - ix, tx);
```

#### 780. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6220` → after: `L6078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6078) · [Before (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6220)

```diff
-               const Ms = vs.MA(ws, Hs, Ts);
+               const Nx = Sx.Vj(Kx, ox, rx);
```

#### 781. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6226-L6227` → after: `L6084-L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6084-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6084-L6085) · [Before (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6226-L6227)

```diff
-                 cs = Ms.EB,
-                 Gs = Ms.Wa,
+                 Px = Nx.II,
+                 zx = Nx.aX,
```

#### 782. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6229` → after: `L6087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6087) · [Before (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6229)

```diff
-               for (let fs = Math.max(Qs - as, 0); fs < Bs; fs++) {
+               for (let Ox = Math.max(Hx - ix, 0); Ox < Xx; Ox++) {
```

#### 783. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6238` → after: `L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6096) · [Before (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6238)

```diff
-                         0 !== Ks[ws] && ls.push(Os + Qs, as + fs, ys + Ts, ws)
+                         0 !== cx[Kx] && Jx.push(Ix + Hx, ix + Ox, Ax + rx, Kx)
```

#### 784. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6242` → after: `L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6100) · [Before (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6242)

```diff
-                           0 !== Ks[ws] && ls.push(Os + Qs, as + fs, ys + Ts, ws)
+                           0 !== cx[Kx] && Jx.push(Ix + Hx, ix + Ox, Ax + rx, Kx)
```

#### 785. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6253-L6254` → after: `L6111-L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6111-L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6111-L6112) · [Before (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6253-L6254)

```diff
-     var pF = fs(38704),
-       xF = fs(35667);
+     var Qt = Ox(39067),
+       mt = Ox(35912);
```

#### 786. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6257` → after: `L6115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6115) · [Before (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6257)

```diff
-         this.Ca = ss, this.bloxd = Qs, this.userContext = fs, this.output = Ts, this.sounds = ws, this.chunks = void 0, this.actionRay = {
+         this.xX = xx, this.bloxd = Hx, this.userContext = Ox, this.output = rx, this.sounds = Kx, this.chunks = void 0, this.actionRay = {
```

#### 787. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6260` → after: `L6118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6118) · [Before (L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6260)

```diff
-         }, this.chunks = new IF(ss.tH)
+         }, this.chunks = new Mt(xx.Ki)
```

#### 788. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6267-L6268` → after: `L6125-L6126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6125-L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6125-L6126) · [Before (L6267-L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6267-L6268)

```diff
-         const fs = null === (Qs = this.Ca.YC.E_(this.toLocalId(ss))) || void 0 === Qs ? void 0 : Qs.position;
-         if (!fs) throw new Error(`Entity ${ss} has no replicated position`);
+         const Ox = null === (Hx = this.xX.kF.n_(this.toLocalId(xx))) || void 0 === Hx ? void 0 : Hx.position;
+         if (!Ox) throw new Error(`Entity ${xx} has no replicated position`);
```

#### 789. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6272` → after: `L6130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6130) · [Before (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6272)

```diff
-         return !!this.bloxd.client.isClientGameSessionActive() && (null === ss || void 0 === ss || Boolean(this.Ca.YC.E_(this.toLocalId(ss))))
+         return !!this.bloxd.client.isClientGameSessionActive() && (null === xx || void 0 === xx || Boolean(this.xX.kF.n_(this.toLocalId(xx))))
```

#### 790. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6276` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6134) · [Before (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6276)

```diff
-         return !1 !== (null === (Qs = this.Ca.YC.gTs(this.toLocalId(ss))) || void 0 === Qs ? void 0 : Qs.isAlive)
+         return !1 !== (null === (Hx = this.xX.kF.qrx(this.toLocalId(xx))) || void 0 === Hx ? void 0 : Hx.isAlive)
```

#### 791. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6280` → after: `L6138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6138) · [Before (L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6280)

```diff
-         return null === Ts || Ts !== this.Ca.qm && "Player" !== this.getEntityType(Ts) ? this.bloxd.getDefaultItemStat(Qs, fs) : this.bloxd.getItemStat(Ts, Qs, fs)
+         return null === rx || rx !== this.xX.sL && "Player" !== this.getEntityType(rx) ? this.bloxd.getDefaultItemStat(Hx, Ox) : this.bloxd.getItemStat(rx, Hx, Ox)
```

#### 792. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6283` → after: `L6141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6141) · [Before (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6283)

```diff
-         if (ss !== this.Ca.qm && ss !== this.Ca.Jm) throw new Error("Attempted to get a client option for a player that is not the local player");
+         if (xx !== this.xX.sL && xx !== this.xX.dL) throw new Error("Attempted to get a client option for a player that is not the local player");
```

#### 793. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6289` → after: `L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6147) · [Before (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6289)

```diff
-         this.assertLocalPlayer(ss, "open shop"), Ms.k.oU("showShopFromServer", {
+         this.assertLocalPlayer(xx, "open shop"), Nx.j.ao("showShopFromServer", {
```

#### 794. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6291` → after: `L6149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6149) · [Before (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6291)

```diff
-           TK: fs
+           xc: Ox
```

#### 795. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6300` → after: `L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6158) · [Before (L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6300)

```diff
-         }]), Ms.k.oU("chat", {
+         }]), Nx.j.ao("chat", {
```

#### 796. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6326` → after: `L6184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6184) · [Before (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6326)

```diff
-         this.assertLocalPlayer(ss, "set an other-entity setting"), (0, tF.f)(Qs), (0, tF.e)(Qs, fs, Ts)
+         this.assertLocalPlayer(xx, "set an other-entity setting"), (0, ut.h)(Hx), (0, ut.e)(Hx, Ox, rx)
```

#### 797. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6329` → after: `L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6187) · [Before (L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6329)

```diff
-         return this.Ca.YC.oN(ss)
+         return this.xX.kF.fW(xx)
```

#### 798. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6333` → after: `L6191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6191) · [Before (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6333)

```diff
-         const Ts = null === (fs = this.Ca.YC.E_(this.toLocalId(ss))) || void 0 === fs ? void 0 : fs.K4;
+         const rx = null === (Ox = this.xX.kF.n_(this.toLocalId(xx))) || void 0 === Ox ? void 0 : Ox.R7;
```

#### 799. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6335` → after: `L6193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6193) · [Before (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6335)

```diff
-         const ws = this.Ca.za;
+         const Kx = this.xX.NX;
```

#### 800. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6342` → after: `L6200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6200) · [Before (L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6342)

```diff
-         return this.Ca.YC.E_(Ts) && null !== (Qs = null === (fs = (0, ol.getCaughtUpMeshRotation)(this.Ca, Ts)) || void 0 === fs ? void 0 : fs.renderRotation[1]) && void 0 !== Qs ? Qs : null
+         return this.xX.kF.n_(rx) && null !== (Hx = null === (Ox = (0, BJ.getCaughtUpMeshRotation)(this.xX, rx)) || void 0 === Ox ? void 0 : Ox.renderRotation[1]) && void 0 !== Hx ? Hx : null
```

#### 801. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6346` → after: `L6204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6204) · [Before (L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6346)

```diff
-         return this.Ca.YC.gTs(Qs) && this.Ca.YC.E_(Qs) ? this.bloxd.getLifeformEyeHeight(Qs) : null
+         return this.xX.kF.qrx(Hx) && this.xX.kF.n_(Hx) ? this.bloxd.getLifeformEyeHeight(Hx) : null
```

#### 802. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6351-L6352` → after: `L6209-L6210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6209-L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6209-L6210) · [Before (L6351-L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6351-L6352)

```diff
-           Ds = this.Ca.YC.gTs(ws);
-         return !(!Ds || !1 === (null === (Qs = Ds.meshEnabledCombinator) || void 0 === Qs ? void 0 : Qs._getTotalBooleanVal()) || Ds.drawnHidden) && !0 !== (null === (fs = this.Ca.pM[this.Ca.qm]) || void 0 === fs || null === (Ts = fs[ws]) || void 0 === Ts ? void 0 : Ts._invisible … [truncated]
+           hx = this.xX.kF.qrx(Kx);
+         return !(!hx || !1 === (null === (Hx = hx.meshEnabledCombinator) || void 0 === Hx ? void 0 : Hx._getTotalBooleanVal()) || hx.drawnHidden) && !0 !== (null === (Ox = this.xX.OA[this.xX.sL]) || void 0 === Ox || null === (rx = Ox[Kx]) || void 0 === rx ? void 0 : rx._invisible … [truncated]
```

#### 803. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6359` → after: `L6217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6217) · [Before (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6359)

```diff
-         return null !== (Qs = dF.c[ss]) && void 0 !== Qs ? Qs : null
+         return null !== (Hx = Ft.c[xx]) && void 0 !== Hx ? Hx : null
```

#### 804. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6363` → after: `L6221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6221) · [Before (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6363)

```diff
-         const Qs = this.Ca.YC.fTs(this.Ca.qm);
+         const Hx = this.xX.kF.Hrx(this.xX.sL);
```

#### 805. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6366` → after: `L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6224) · [Before (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6366)

```diff
-           jumpHeld: !0 === (null === (ss = this.Ca.YC.GTs(this.Ca.qm)) || void 0 === ss ? void 0 : ss.jumping)
+           jumpHeld: !0 === (null === (xx = this.xX.kF.Prx(this.xX.sL)) || void 0 === xx ? void 0 : xx.jumping)
```

#### 806. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6370-L6371` → after: `L6228-L6229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6228-L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6228-L6229) · [Before (L6370-L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6370-L6371)

```diff
-         const ss = this.Ca.YC.fTs(this.Ca.qm);
-         return !!ss && (0, Ss.u)(ss.physicsState.type)
+         const xx = this.xX.kF.Hrx(this.xX.sL);
+         return !!xx && (0, kx.y)(xx.physicsState.type)
```

#### 807. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6373` → after: `L6231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6231) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6373)

```diff
-       WTs(ss) {
+       Vrx(xx) {
```

#### 808. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6375` → after: `L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6233) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6375)

```diff
-         return this.isLocalPlayer(ss) && null !== (Qs = null === (fs = this.Ca.YC.jTs(this.Ca.qm)) || void 0 === fs ? void 0 : fs.selectedItem) && void 0 !== Qs ? Qs : null
+         return this.isLocalPlayer(xx) && null !== (Hx = null === (Ox = this.xX.kF.zrx(this.xX.sL)) || void 0 === Ox ? void 0 : Ox.selectedItem) && void 0 !== Hx ? Hx : null
```

#### 809. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6378` → after: `L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6236) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6378)

```diff
-         return this.Ca.YC.CTs(this.Ca.qm).getItems()
+         return this.xX.kF.Wrx(this.xX.sL).getItems()
```

#### 810. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6382-L6383` → after: `L6240-L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6240-L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6240-L6241) · [Before (L6382-L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6382-L6383)

```diff
-         const Ts = null === (ss = this.Ca.YC.bTs(this.Ca.qm)) || void 0 === ss ? void 0 : ss.uC;
-         return null !== Ts && void 0 !== Ts && Ts.isGun() ? null !== (Qs = null === (fs = Ts.inaccuracyCalculator) || void 0 === fs ? void 0 : fs.getInaccuracy()) && void 0 !== Qs ? Qs : 0 : null
+         const rx = null === (xx = this.xX.kF.Lrx(this.xX.sL)) || void 0 === xx ? void 0 : xx.jF;
+         return null !== rx && void 0 !== rx && rx.isGun() ? null !== (Hx = null === (Ox = rx.inaccuracyCalculator) || void 0 === Ox ? void 0 : Ox.getInaccuracy()) && void 0 !== Hx ? Hx : 0 : null
```

#### 811. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6387` → after: `L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6245) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6387)

```diff
-         const Ts = (0, pF.d)(YK.d.get("crosshairGameView"), YK.d.get("crosshairShownOverride"));
+         const rx = (0, Qt.e)(Ec.b.get("crosshairGameView"), Ec.b.get("crosshairShownOverride"));
```

#### 812. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6389-L6390` → after: `L6247-L6248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6247-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6247-L6248) · [Before (L6389-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6389-L6390)

```diff
-         const ws = null === (ss = this.Ca.YC.bTs(this.Ca.qm)) || void 0 === ss ? void 0 : ss.uC,
-           Ds = this.bloxd.getClientPredictedOption(this.Ca.qm, "gunshotOrigin"),
+         const Kx = null === (xx = this.xX.kF.Lrx(this.xX.sL)) || void 0 === xx ? void 0 : xx.jF,
+           hx = this.bloxd.getClientPredictedOption(this.xX.sL, "gunshotOrigin"),
```

#### 813. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6393` → after: `L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6251) · [Before (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6393)

```diff
-         return (0, pF.i)({
+         return (0, Qt.j)({
```

#### 814. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6396` → after: `L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6254) · [Before (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6396)

```diff
-         }, this.Ca.camera.Y_ > 1, (0, xF.b)(), Ds)
+         }, this.xX.camera.e_ > 1, (0, mt.e)(), hx)
```

#### 815. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6399` → after: `L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6257) · [Before (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6399)

```diff
-         YK.d.set({
+         Ec.b.set({
```

#### 816. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6404` → after: `L6262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6262) · [Before (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6404)

```diff
-         return this.isLocalPlayer(ss) ? this.Ca.YC.CTs(this.Ca.qm).getFreeSlotCount() : null
+         return this.isLocalPlayer(xx) ? this.xX.kF.Wrx(this.xX.sL).getFreeSlotCount() : null
```

#### 817. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6407` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6265) · [Before (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6407)

```diff
-         return this.isLocalPlayer(ss) ? this.Ca.YC.CTs(this.Ca.qm).getSelectedSlotIndex() : null
+         return this.isLocalPlayer(xx) ? this.xX.kF.Wrx(this.xX.sL).getSelectedSlotIndex() : null
```

#### 818. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6410` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6268) · [Before (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6410)

```diff
-         return this.isLocalPlayer(ss) ? this.Ca.YC.kTs(this.Ca.qm).getItemAtIdx(Qs) : null
+         return this.isLocalPlayer(xx) ? this.xX.kF.Yrx(this.xX.sL).getItemAtIdx(Hx) : null
```

#### 819. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6413` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6271) · [Before (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6413)

```diff
-         return JF.d.swapPosClient(this.Ca.YC.kTs(this.Ca.qm), ss, Qs)
+         return dt.e.swapPosClient(this.xX.kF.Yrx(this.xX.sL), xx, Hx)
```

#### 820. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6416` → after: `L6274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6274) · [Before (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6416)

```diff
-         return this.Ca.YC.GTs(this.toLocalId(ss)).crouching
+         return this.xX.kF.Prx(this.toLocalId(xx)).crouching
```

#### 821. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6420` → after: `L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6278) · [Before (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6420)

```diff
-         const Qs = null === (ss = this.Ca.YC.bTs(this.Ca.qm)) || void 0 === ss ? void 0 : ss.fistItem;
+         const Hx = null === (xx = this.xX.kF.Lrx(this.xX.sL)) || void 0 === xx ? void 0 : xx.fistItem;
```

#### 822. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6425` → after: `L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6283) · [Before (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6425)

```diff
-         return !0 === (null === (ss = this.Ca.YC.bTs(this.Ca.qm)) || void 0 === ss || null === (Qs = ss.fistItem) || void 0 === Qs ? void 0 : Qs.attemptingToBreak)
+         return !0 === (null === (xx = this.xX.kF.Lrx(this.xX.sL)) || void 0 === xx || null === (Hx = xx.fistItem) || void 0 === Hx ? void 0 : Hx.attemptingToBreak)
```

#### 823. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6428` → after: `L6286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6286) · [Before (L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6428)

```diff
-         return this.Ca.Cfs
+         return this.xX.WOx
```

#### 824. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6432-L6433` → after: `L6290-L6291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6290-L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6290-L6291) · [Before (L6432-L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6432-L6433)

```diff
-         this.Ca.N7(null !== (ss = this.Ca.Vfs) && void 0 !== ss ? ss : this.Ca.camera.f4(), this.actionRay.origin);
-         const fs = null !== (Qs = this.Ca.Efs) && void 0 !== Qs ? Qs : this.Ca.camera.W8();
+         this.xX.i5(null !== (xx = this.xX.ROx) && void 0 !== xx ? xx : this.xX.camera.N9(), this.actionRay.origin);
+         const Ox = null !== (Hx = this.xX.UOx) && void 0 !== Hx ? Hx : this.xX.camera.Z5();
```

#### 825. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6438` → after: `L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6296) · [Before (L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6438)

```diff
-         return this.bloxd.posSatisfiesModifyConstraints(this.Ca.qm, ss, Qs, fs)
+         return this.bloxd.posSatisfiesModifyConstraints(this.xX.sL, xx, Hx, Ox)
```

#### 826. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6441` → after: `L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6299) · [Before (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6441)

```diff
-         return this.Ca.FH.F_(ss) && !this.Ca.tH.EW.has(ss)
+         return this.xX.Qo.r_(xx) && !this.xX.Ki.Zk.has(xx)
```

#### 827. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6448` → after: `L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6306) · [Before (L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6448)

```diff
-         return (0, Us.g)(ss)
+         return (0, Dx.f)(xx)
```

#### 828. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6450-L6451` → after: `L6308-L6309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6308-L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6308-L6309) · [Before (L6450-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6450-L6451)

```diff
-       BTs(ss, Qs, fs, Ts, ws) {
-         return this.Ca.YC.BTs(ss, Qs, fs, this.Ca.FH.iW(Ts), ws)
+       orx(xx, Hx, Ox, rx, Kx) {
+         return this.xX.kF.orx(xx, Hx, Ox, this.xX.Qo.Vk(rx), Kx)
```

#### 829. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6463` → after: `L6321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6321) · [Before (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6463)

```diff
-         return this.bloxd.U_(ss, Qs, fs)
+         return this.bloxd.J_(xx, Hx, Ox)
```

#### 830. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6466` → after: `L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6324) · [Before (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6466)

```diff
-         return this.bloxd.pN(ss, Qs, fs)
+         return this.bloxd.oW(xx, Hx, Ox)
```

#### 831. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6471-L6472` → after: `L6329-L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6329-L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6329-L6330) · [Before (L6471-L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6471-L6472)

```diff
-         const Ks = this.sounds.play(Qs, fs, null === ws || void 0 === ws ? void 0 : ws.bs, null === ws || void 0 === ws ? void 0 : ws.maxHearDist, null === ws || void 0 === ws ? void 0 : ws.refDistance, Ds);
-         return 1 === Ts ? Ks : Ks.rate(Ts)
+         const cx = this.sounds.play(Hx, Ox, null === Kx || void 0 === Kx ? void 0 : Kx.wx, null === Kx || void 0 === Kx ? void 0 : Kx.maxHearDist, null === Kx || void 0 === Kx ? void 0 : Kx.refDistance, hx);
+         return 1 === rx ? cx : cx.rate(rx)
```

#### 832. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6478` → after: `L6336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6336) · [Before (L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6478)

```diff
-         this.bloxd.xM(ss, Qs, fs, Ts)
+         this.bloxd.rA(xx, Hx, Ox, rx)
```

#### 833. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6532` → after: `L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6390) · [Before (L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6532)

```diff
-         return (0, rF.d)(ss)
+         return (0, Gt.h)(xx)
```

#### 834. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6535` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6393) · [Before (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6535)

```diff
-         return null !== ss && void 0 !== ss && this.toLocalId(ss) === this.Ca.qm
+         return null !== xx && void 0 !== xx && this.toLocalId(xx) === this.xX.sL
```

#### 835. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6539-L6540` → after: `L6397-L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6397-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6397-L6398) · [Before (L6539-L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6539-L6540)

```diff
-         const fs = this.Ca.YC.getState(ss, "lineToEntity");
-         return null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.lineToEId) && void 0 !== Qs ? Qs : null
+         const Ox = this.xX.kF.getState(xx, "lineToEntity");
+         return null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.lineToEId) && void 0 !== Hx ? Hx : null
```

#### 836. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6543` → after: `L6401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6401) · [Before (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6543)

```diff
-         return this.Ca.camera.oN()
+         return this.xX.camera.fW()
```

#### 837. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6546` → after: `L6404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6404) · [Before (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6546)

```diff
-         return this.Ca.jH.sss().far
+         return this.xX.yo.txx().far
```

#### 838. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6555` → after: `L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6413) · [Before (L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6555)

```diff
-         const Qs = this.Ca.YC.getState(ss, "itemState");
+         const Hx = this.xX.kF.getState(xx, "itemState");
```

#### 839. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6559-L6561` → after: `L6417-L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6417-L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6417-L6419) · [Before (L6559-L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6559-L6561)

```diff
-         (0, ms.sendColyMessage)(lF.pg, {
-           iK: `/${ss}`,
-           VK: null
+         (0, ex.sendColyMessage)(Ot.yg, {
+           Uc: `/${xx}`,
+           qc: null
```

#### 840. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6565` → after: `L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6423) · [Before (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6565)

```diff
-         return ss === this.Ca.Jm ? this.Ca.qm : ss
+         return xx === this.xX.dL ? this.xX.sL : xx
```

#### 841. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6568` → after: `L6426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6426) · [Before (L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6568)

```diff
-         if (ss !== this.Ca.qm) throw new Error(`Attempted to ${Qs} for a player that is not the local player`)
+         if (xx !== this.xX.sL) throw new Error(`Attempted to ${Hx} for a player that is not the local player`)
```

#### 842. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6571` → after: `L6429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6429) · [Before (L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6571)

```diff
-     var mF = fs(41196);
+     var nt = Ox(41500);
```

#### 843. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6576` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6434) · [Before (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6576)

```diff
-         const Qs = (0, Gs.m)(ss, "groundArrowPathTex", {
+         const Hx = (0, zx.i)(xx, "groundArrowPathTex", {
```

#### 844. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6580` → after: `L6438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6438) · [Before (L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6580)

```diff
-             samplingMode: Ns.h.nearestNearestMipLinear,
+             samplingMode: ax.l.nearestNearestMipLinear,
```

#### 845. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6582` → after: `L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6440) · [Before (L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6582)

```diff
-             wrap: Ns.b.wrap
+             wrap: ax.d.wrap
```

#### 846. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6584` → after: `L6442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6442) · [Before (L6584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6584)

```diff
-           fs = (0, Gs.k)(Qs),
+           Ox = (0, zx.h)(Hx),
```

#### 847. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6597` → after: `L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6455) · [Before (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6597)

```diff
-         return (0, Gs.I)(Qs, !0, !1), Qs
+         return (0, zx.Y)(Hx, !0, !1), Hx
```

#### 848. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6599` → after: `L6457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6457) · [Before (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6599)

```diff
-       return (0, bs.c)({
+       return (0, Vx.e)({
```

#### 849. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6601` → after: `L6459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6459) · [Before (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6601)

```diff
-         qA: ss,
+         oN: xx,
```

#### 850. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6606` → after: `L6464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6464) · [Before (L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6606)

```diff
-           emissiveColor: (0, mF.d)(Qs),
+           emissiveColor: (0, nt.b)(Hx),
```

#### 851. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6621-L6622` → after: `L6479-L6480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6479-L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6479-L6480) · [Before (L6621-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6621-L6622)

```diff
-       zF = null !== ss && void 0 !== ss ? ss : EF;
-       for (const Qs of YF)(0, bs.g)(Qs, {
+       Et = null !== xx && void 0 !== xx ? xx : pt;
+       for (const Hx of Rt)(0, Vx.h)(Hx, {
```

#### 852. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6629` → after: `L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6487) · [Before (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6629)

```diff
-         this.Ca = ss, this.buffers = Qs, this.positions = void 0, this.uvs = void 0, this.cachedIndices = void 0, this.edgeResult = {
+         this.xX = xx, this.buffers = Hx, this.positions = void 0, this.uvs = void 0, this.cachedIndices = void 0, this.edgeResult = {
```

#### 853. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6636-L6637` → after: `L6494-L6495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6494-L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6494-L6495) · [Before (L6636-L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6636-L6637)

```diff
-           (0, bs.g)(ss, {
-             emissiveColor: (0, mF.d)(Qs)
+           (0, Vx.h)(xx, {
+             emissiveColor: (0, nt.b)(Hx)
```

#### 854. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6642` → after: `L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6500) · [Before (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6642)

```diff
-         this.uvOffset = (this.uvOffset + Qs / 1e3 * .55) % 3, this.material && (0, Gs.A)(this.material, -this.uvOffset);
+         this.uvOffset = (this.uvOffset + Hx / 1e3 * .55) % 3, this.material && (0, zx.J)(this.material, -this.uvOffset);
```

#### 855. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6648` → after: `L6506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6506) · [Before (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6648)

```diff
-         null === (ss = this.mesh) || void 0 === ss || ss.JG(!1)
+         null === (xx = this.mesh) || void 0 === xx || xx.aY(!1)
```

#### 856. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6661` → after: `L6519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6519) · [Before (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6661)

```diff
-         } = this.buffers, [ls, Fs] = Ds, [vs, Us] = Ks, Hs = this.positions, as = this.uvs;
+         } = this.buffers, [Jx, tx] = hx, [Sx, Dx] = cx, ox = this.positions, ix = this.uvs;
```

#### 857. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6664` → after: `L6522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6522) · [Before (L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6664)

```diff
-         Bs = this.writeStripVerts(Hs, as, Bs, Qs[0], fs[0] + bF, Ts[0], ls, Fs, Os);
+         Xx = this.writeStripVerts(ox, ix, Xx, Hx[0], Ox[0] + qt, rx[0], Jx, tx, Ix);
```

#### 858. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6671` → after: `L6529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6529) · [Before (L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6671)

```diff
-             const Qs = this.buildWallClimb(Hs, as, Bs, Os, As, ss, Ds, Ks, ls, Fs, vs, Us);
+             const Hx = this.buildWallClimb(ox, ix, Xx, Ix, jx, xx, hx, cx, Jx, tx, Sx, Dx);
```

#### 859. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6678` → after: `L6536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6536) · [Before (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6678)

```diff
-           Bs = this.writeStripVerts(Hs, as, Bs, Qs[As], Ds + bF, Ts[As], ls, Fs, Os)
+           Xx = this.writeStripVerts(ox, ix, Xx, Hx[jx], hx + qt, rx[jx], Jx, tx, Ix)
```

#### 860. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6687-L6688` → after: `L6545-L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6545-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6545-L6546) · [Before (L6687-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6687-L6688)

```diff
-           as = Fs / 3;
-         return Qs[Hs] = 0, Qs[Hs + 1] = as, Qs[Hs + 2] = 1, Qs[Hs + 3] = as, fs + 6
+           ix = tx / 3;
+         return Hx[ox] = 0, Hx[ox + 1] = ix, Hx[ox + 2] = 1, Hx[ox + 3] = ix, Ox + 6
```

#### 861. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6692` → after: `L6550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6550) · [Before (L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6692)

```diff
-           sampleX: as,
+           sampleX: ix,
```

#### 862. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6694` → after: `L6552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6552) · [Before (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6694)

```diff
-         } = this.buffers, Os = this.findBlockEdge(as[ws - 1], Bs[ws - 1], as[ws], Bs[ws]);
+         } = this.buffers, Ix = this.findBlockEdge(ix[Kx - 1], Xx[Kx - 1], ix[Kx], Xx[Kx]);
```

#### 863. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6704` → after: `L6562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6562) · [Before (L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6704)

```diff
-         const ns = Os.pos[0] - as[ws - 1],
+         const Tx = Ix.pos[0] - ix[Kx - 1],
```

#### 864. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6707` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6565) · [Before (L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6707)

```diff
-         const cs = as[ws] - Os.pos[0],
+         const Px = ix[Kx] - Ix.pos[0],
```

#### 865. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6719` → after: `L6577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6577) · [Before (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6719)

```diff
-         this.material || (this.material = VF(this.Ca.jH.Rm(), this.colour, zF.alpha), YF.add(this.material));
+         this.material || (this.material = et(this.xX.yo.qL(), this.colour, Et.alpha), Rt.add(this.material));
```

#### 866. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6739` → after: `L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6597) · [Before (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6739)

```diff
-           this.mesh ? (0, ns.c)(this.mesh, Ts) : (this.mesh = (0, ns.n)(this.Ca.jH, "groundArrowPath", Ts), this.mesh.material = this.material, this.mesh.iA = !1, this.mesh.receiveShadows = !1, this.mesh.JO = !0, this.Ca.jH.EA(this.mesh, !1, this.Ca.za))
+           this.mesh ? (0, Tx.d)(this.mesh, rx) : (this.mesh = (0, Tx.v)(this.xX.yo, "groundArrowPath", rx), this.mesh.material = this.material, this.mesh.XN = !1, this.mesh.receiveShadows = !1, this.mesh.Kj = !0, this.xX.yo.jN(this.mesh, !1, this.xX.NX))
```

#### 867. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6741` → after: `L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6599) · [Before (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6741)

```diff
-         (0, ts.t)(this.mesh, 0, 0, 0), this.mesh.JG(!0)
+         (0, bx.p)(this.mesh, 0, 0, 0), this.mesh.aY(!0)
```

#### 868. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6751` → after: `L6609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6609) · [Before (L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6751)

```diff
-       const Ds = ((fs > 0 ? ws : Ts) - ss) / fs;
+       const hx = ((Ox > 0 ? Kx : rx) - xx) / Ox;
```

#### 869. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6754` → after: `L6612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6612) · [Before (L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6754)

```diff
-     var RF = fs(40947);
+     var wt = Ox(41256);
```

#### 870. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6760` → after: `L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6618) · [Before (L6760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6760)

```diff
-       const Ts = null !== fs && void 0 !== fs ? fs : ss.childrenNodeParams,
+       const rx = null !== Ox && void 0 !== Ox ? Ox : xx.childrenNodeParams,
```

#### 871. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6769` → after: `L6627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6627) · [Before (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6769)

```diff
-         this.Ca = ss, this.nametagBases = new WeakMap, this.nametags = new Map, this.rotations = new Set
+         this.xX = xx, this.nametagBases = new WeakMap, this.nametags = new Map, this.rotations = new Set
```

#### 872. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6772` → after: `L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6630) · [Before (L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6772)

```diff
-         const fs = this.Ca.YC.XTs(ss);
+         const Ox = this.xX.kF.wrx(xx);
```

#### 873. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6777` → after: `L6635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6635) · [Before (L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6777)

```diff
-         const Ds = (null !== ws && void 0 !== ws ? ws : RF.b) + Qs;
+         const hx = (null !== Kx && void 0 !== Kx ? Kx : wt.b) + Hx;
```

#### 874. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6790` → after: `L6648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6648) · [Before (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6790)

```diff
-           fs && this.Ca.YC.XTs(ss) === Qs && Qs.nameYOffset === fs.written && (Qs.nameYOffset = fs.base), this.nametagBases.delete(Qs)
+           Ox && this.xX.kF.wrx(xx) === Hx && Hx.nameYOffset === Ox.written && (Hx.nameYOffset = Ox.base), this.nametagBases.delete(Hx)
```

#### 875. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6801` → after: `L6659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6659) · [Before (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6801)

```diff
-         return null !== (Qs = this.Ca.YC.getState(ss, "meshRotation")) && void 0 !== Qs ? Qs : null
+         return null !== (Hx = this.xX.kF.getState(xx, "meshRotation")) && void 0 !== Hx ? Hx : null
```

#### 876. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6804` → after: `L6662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6662) · [Before (L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6804)

```diff
-     var sv = fs(40526);
+     var Ct = Ox(40861);
```

#### 877. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6807` → after: `L6665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6665) · [Before (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6807)

```diff
-         this.Ca = ss, this.meshes = new Map, this.materials = new Map, this.nextKey = 1
+         this.xX = xx, this.meshes = new Map, this.materials = new Map, this.nextKey = 1
```

#### 878. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6811-L6812` → after: `L6669-L6670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6669-L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6669-L6670) · [Before (L6811-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6811-L6812)

```diff
-           ws = this.Ca.jH,
-           Ds = (0, ns.k)(ws, `gameMesh${Ts}`, {
+           Kx = this.xX.yo,
+           hx = (0, Tx.r)(Kx, `gameMesh${rx}`, {
```

#### 879. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6820` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6678) · [Before (L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6820)

```diff
-         return Ds.material = Ks, Ds.iA = !1, Ds.receiveShadows = !1, Ds.JO = !0, ws.EA(Ds, !1, fs), this.meshes.set(Ts, {
+         return hx.material = cx, hx.XN = !1, hx.receiveShadows = !1, hx.Kj = !0, Kx.jN(hx, !1, Ox), this.meshes.set(rx, {
```

#### 880. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6823` → after: `L6681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6681) · [Before (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6823)

```diff
-           scrolls: (0, sv.g)(Qs)
+           scrolls: (0, Ct.i)(Hx)
```

#### 881. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6835` → after: `L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6693) · [Before (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6835)

```diff
-         ls && (fs && ls.node.position.sH(this.Ca.OTs(fs, null, [])), void 0 !== Ts && ls.node.JG(Ts), ws && ls.scrolls && (0, Gs.A)(ls.material, ws[1]), void 0 !== Ds && (ls.node.visibility = Ds), Ks && ls.node.cH.set(Ks[0], Ks[1], Ks[2]))
+         Jx && (Ox && Jx.node.position.zo(this.xX.irx(Ox, null, [])), void 0 !== rx && Jx.node.aY(rx), Kx && Jx.scrolls && (0, zx.J)(Jx.material, Kx[1]), void 0 !== hx && (Jx.node.visibility = hx), cx && Jx.node.Co.set(cx[0], cx[1], cx[2]))
```

#### 882. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6855` → after: `L6713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6713) · [Before (L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6855)

```diff
-               return ss.opaque ? `flat ${ss.rgb.join(" ")} opaque` : `flat ${ss.rgb.join(" ")} ${ss.alpha}${ss.onTop?" onTop":""}`;
+               return xx.opaque ? `flat ${xx.rgb.join(" ")} opaque` : `flat ${xx.rgb.join(" ")} ${xx.alpha}${xx.onTop?" onTop":""}`;
```

#### 883. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6857` → after: `L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6715) · [Before (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6857)

```diff
-               return `chevrons ${ss.colour} ${ss.alpha}`;
+               return `chevrons ${xx.colour} ${xx.alpha}`;
```

#### 884. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6879` → after: `L6737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6737) · [Before (L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6879)

```diff
-             const Qs = VF(this.Ca.jH.Rm(), ss.colour, ss.alpha);
+             const Hx = et(this.xX.yo.qL(), xx.colour, xx.alpha);
```

#### 885. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6900` → after: `L6758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6758) · [Before (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6900)

```diff
-         const Qs = this.Ca.jH.Rm(),
+         const Hx = this.xX.yo.qL(),
```

#### 886. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6902-L6903` → after: `L6760-L6761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6760-L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6760-L6761) · [Before (L6902-L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6902-L6903)

```diff
-             wrapU: Ns.b.clamp,
-             wrapV: Ns.b.clamp,
+             wrapU: ax.d.clamp,
+             wrapV: ax.d.clamp,
```

#### 887. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6910` → after: `L6768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6768) · [Before (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6910)

```diff
-             samplingMode: Ns.h.nearest,
+             samplingMode: ax.l.nearest,
```

#### 888. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6913` → after: `L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6771) · [Before (L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6913)

```diff
-         return null === (ss = this.Ca.jH.oO) || void 0 === ss || ss.prepareTexture(Ts), (0, bs.c)({
+         return null === (xx = this.xX.yo.Yj) || void 0 === xx || xx.prepareTexture(rx), (0, Vx.e)({
```

#### 889. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6915` → after: `L6773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6773) · [Before (L6915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6915)

```diff
-           qA: Qs,
+           oN: Hx,
```

#### 890. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6917-L6918` → after: `L6775-L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6775-L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6775-L6776) · [Before (L6917-L6918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6917-L6918)

```diff
-             ...Gs.d,
-             transparencyMode: Zs.n.alphaTest,
+             ...zx.e,
+             transparencyMode: ux.p.alphaTest,
```

#### 891. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6930` → after: `L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6788) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6930)

```diff
-           transparencyMode: Zs.n.alphaBlend,
+           transparencyMode: ux.p.alphaBlend,
```

#### 892. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6932` → after: `L6790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6790) · [Before (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6932)

```diff
-           depthFunction: Ts ? Zs.j.always : 0
+           depthFunction: rx ? ux.h.always : 0
```

#### 893. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6934` → after: `L6792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6792) · [Before (L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6934)

```diff
-         return (0, bs.c)({
+         return (0, Vx.e)({
```

#### 894. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6936` → after: `L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6794) · [Before (L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6936)

```diff
-           qA: this.Ca.jH.Rm(),
+           oN: this.xX.yo.qL(),
```

#### 895. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6949` → after: `L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6807) · [Before (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6949)

```diff
-     var fv = fs(41199);
+     var yt = Ox(41508);
```

#### 896. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6953` → after: `L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6811) · [Before (L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6953)

```diff
-         this.Ca = ss, this.pools = new Set, this.ctx = {
+         this.xX = xx, this.pools = new Set, this.ctx = {
```

#### 897. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6961` → after: `L6819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6819) · [Before (L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6961)

```diff
-           ss.budget = 24, ss.frame++, ss.lit = this.Ca.jH.rA;
+           xx.budget = 24, xx.frame++, xx.lit = this.xX.yo.cN;
```

#### 898. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6968` → after: `L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6826) · [Before (L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6968)

```diff
-         const Ts = new Dv(this.Ca, fs, ss, Qs, (ss => {
+         const rx = new HS(this.xX, Ox, xx, Hx, (xx => {
```

#### 899. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6971` → after: `L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6829) · [Before (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6971)

```diff
-         return 0 === this.pools.size && this.Ca.on("beforeRender", this.onBeforeRender), this.pools.add(Ts), Ts
+         return 0 === this.pools.size && this.xX.on("beforeRender", this.onBeforeRender), this.pools.add(rx), rx
```

#### 900. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6977` → after: `L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6835) · [Before (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6977)

```diff
-         this.pools.delete(ss) && 0 === this.pools.size && this.Ca.off("beforeRender", this.onBeforeRender)
+         this.pools.delete(xx) && 0 === this.pools.size && this.xX.off("beforeRender", this.onBeforeRender)
```

#### 901. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6982-L6983` → after: `L6840-L6841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6840-L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6840-L6841) · [Before (L6982-L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6982-L6983)

```diff
-         this.Ca = ss, this.type = Qs, this.model = fs, this.onDispose = ws, this.gH = void 0, this.records = void 0, this.count = 0, this.origin = [0, 0, 0], this.placedOffset = [0, 0, 0], this.wasLit = !1, this.dirtyList = [], this.isDirty = void 0, this.dirtyAll = !1, this.ids  … [truncated]
-         const Ds = ss.za;
+         this.xX = xx, this.type = Hx, this.model = Ox, this.onDispose = Kx, this.ji = void 0, this.records = void 0, this.count = 0, this.origin = [0, 0, 0], this.placedOffset = [0, 0, 0], this.wasLit = !1, this.dirtyList = [], this.isDirty = void 0, this.dirtyAll = !1, this.ids  … [truncated]
+         const hx = xx.NX;
```

#### 902. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6993` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6851) · [Before (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6993)

```diff
-         !this.nO && ss >= 0 && ss < this.gH && this.qO(ss, ss + 1)
+         !this.wI && xx >= 0 && xx < this.ji && this.oj(xx, xx + 1)
```

#### 903. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6996` → after: `L6854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6854) · [Before (L6996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6996)

```diff
-         this.nO || (ss = Math.min(Math.max(ss, 0), this.gH)) !== this.count && (this.qO(Math.min(ss, this.count), Math.max(ss, this.count)), this.count = ss)
+         this.wI || (xx = Math.min(Math.max(xx, 0), this.ji)) !== this.count && (this.oj(Math.min(xx, this.count), Math.max(xx, this.count)), this.count = xx)
```

#### 904. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6999` → after: `L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6857) · [Before (L6999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L6999)

```diff
-         (ss = Math.ceil(ss)) <= this.gH || this.nO || (this.records = (0, fv.d)(this.records, new Float32Array(ss * sv.c)), this.ids = (0, fv.d)(this.ids, new Int32Array(ss)), this.isDirty = (0, fv.d)(this.isDirty, new Uint8Array(ss)), this.state = (0, fv.d)(this.state, new Uint8 … [truncated]
+         (xx = Math.ceil(xx)) <= this.ji || this.wI || (this.records = (0, yt.e)(this.records, new Float32Array(xx * Ct.e)), this.ids = (0, yt.e)(this.ids, new Int32Array(xx)), this.isDirty = (0, yt.e)(this.isDirty, new Uint8Array(xx)), this.state = (0, yt.e)(this.state, new Uint8 … [truncated]
```

#### 905. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7002-L7003` → after: `L6860-L6861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6860-L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6860-L6861) · [Before (L7002-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7002-L7003)

```diff
-         if (!this.nO) {
-           this.nO = !0;
+         if (!this.wI) {
+           this.wI = !0;
```

#### 906. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7006-L7007` → after: `L6864-L6865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6864-L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6864-L6865) · [Before (L7006-L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7006-L7007)

```diff
-             for (let Qs = 0; Qs < this.gH; Qs++) 3 === this.state[Qs] && ss.push(this.ids[Qs]);
-             ss.length > 0 && this.Ca.jH.KV.delete(...ss)
+             for (let Hx = 0; Hx < this.ji; Hx++) 3 === this.state[Hx] && xx.push(this.ids[Hx]);
+             xx.length > 0 && this.xX.yo.rV.delete(...xx)
```

#### 907. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7014-L7015` → after: `L6872-L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6872-L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6872-L6873) · [Before (L7014-L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7014-L7015)

```diff
-         if (this.nO) return;
-         const Qs = this.Ca.za,
+         if (this.wI) return;
+         const Hx = this.xX.NX,
```

#### 908. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7037` → after: `L6895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6895) · [Before (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7037)

```diff
-         return ss < this.count && 0 === this.records[ss * sv.c + sv.d]
+         return xx < this.count && 0 === this.records[xx * Ct.e + Ct.f]
```

#### 909. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7040-L7041` → after: `L6898-L6899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6898-L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6898-L6899) · [Before (L7040-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7040-L7041)

```diff
-         const fs = this.Ca.jH.KV;
-         if (!this.visible(ss)) return void(this.shown[ss] && (fs.JG(this.ids[ss], !1), this.shown[ss] = 0));
+         const Ox = this.xX.yo.rV;
+         if (!this.visible(xx)) return void(this.shown[xx] && (Ox.aY(this.ids[xx], !1), this.shown[xx] = 0));
```

#### 910. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7045` → after: `L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6903) · [Before (L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7045)

```diff
-           Ds = ss * sv.c,
+           hx = xx * Ct.e,
```

#### 911. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7055` → after: `L6913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6913) · [Before (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7055)

```diff
-         const as = 0 === this.shown[ss];
+         const ix = 0 === this.shown[xx];
```

#### 912. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7064` → after: `L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6922) · [Before (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7064)

```diff
-           (as || Ks[Ds] !== fs || Ks[Ds + 1] !== Ts || Ks[Ds + 2] !== ws) && (Ks[Ds] = fs, Ks[Ds + 1] = Ts, Ks[Ds + 2] = ws, this.relight(ss, Qs.frame, as))
+           (ix || cx[hx] !== Ox || cx[hx + 1] !== rx || cx[hx + 2] !== Kx) && (cx[hx] = Ox, cx[hx + 1] = rx, cx[hx + 2] = Kx, this.relight(xx, Hx.frame, ix))
```

#### 913. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7066` → after: `L6924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6924) · [Before (L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7066)

```diff
-         as && (fs.JG(ws, !0), this.shown[ss] = 1)
+         ix && (Ox.aY(Kx, !0), this.shown[xx] = 1)
```

#### 914. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7071` → after: `L6929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6929) · [Before (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7071)

```diff
-         const ws = (0, sQ.g)(this.Ca, Tv),
+         const Kx = (0, yx.g)(this.xX, vt),
```

#### 915. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7081` → after: `L6939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6939) · [Before (L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7081)

```diff
-         this.litFrame[ss] = Qs, ls && this.Ca.jH.KV.set(this.ids[ss], "aLightLevels", Ds[Ks], Ds[Ks + 1], Ds[Ks + 2], Ds[Ks + 3])
+         this.litFrame[xx] = Hx, Jx && this.xX.yo.rV.set(this.ids[xx], "aLightLevels", hx[cx], hx[cx + 1], hx[cx + 2], hx[cx + 3])
```

#### 916. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7106-L7107` → after: `L6964-L6965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6964-L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6964-L6965) · [Before (L7106-L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7106-L7107)

```diff
-         const Ts = this.Ca.jH.KV;
-         if (this.nO) return void Ts.delete(Qs);
+         const rx = this.xX.yo.rV;
+         if (this.wI) return void rx.delete(Hx);
```

#### 917. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7115` → after: `L6973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6973) · [Before (L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7115)

```diff
-           lit: this.Ca.jH.rA
+           lit: this.xX.yo.cN
```

#### 918. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7131` → after: `L6989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6989) · [Before (L7131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7131)

```diff
-         this.Ca = ss, this.gameFar = null, this.engineFar = 0
+         this.xX = xx, this.gameFar = null, this.engineFar = 0
```

#### 919. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7134` → after: `L6992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6992) · [Before (L7134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7134)

```diff
-         const Qs = this.Ca.jH.sss(),
+         const Hx = this.xX.yo.txx(),
```

#### 920. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7137` → after: `L6995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6995) · [Before (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7137)

```diff
-         null !== ss ? !Number.isFinite(ss) || ss <= Qs.near || (fs || (this.engineFar = Qs.far), this.gameFar = ss, Qs.far !== ss && (Qs.far = ss, null === (Ts = (ws = this.Ca.jH).sws) || void 0 === Ts || Ts.call(ws))) : (fs && (Qs.far = this.engineFar, null === (Ds = (Ks = this. … [truncated]
+         null !== xx ? !Number.isFinite(xx) || xx <= Hx.near || (Ox || (this.engineFar = Hx.far), this.gameFar = xx, Hx.far !== xx && (Hx.far = xx, null === (rx = (Kx = this.xX.yo).krx) || void 0 === rx || rx.call(Kx))) : (Ox && (Hx.far = this.engineFar, null === (hx = (cx = this. … [truncated]
```

#### 921. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7140-L7144` → after: `L6998-L7002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6998-L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L6998-L7002) · [Before (L7140-L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7140-L7144)

```diff
-     var lv = fs(636),
-       Fv = fs(40474),
-       vv = fs(39279),
-       Uv = fs(41205),
-       Hv = fs(39539);
+     var rS = Ox(724),
+       KS = Ox(40803),
+       hS = Ox(39669),
+       cS = Ox(41511),
+       JS = Ox(39892);
```

#### 922. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7146-L7147` → after: `L7004-L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7004-L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7004-L7005) · [Before (L7146-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7146-L7147)

```diff
-       Bv = new os.rO,
-       Ov = new os.rO,
+       SS = new Cx.hj,
+       DS = new Cx.hj,
```

#### 923. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7149` → after: `L7007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7007) · [Before (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7149)

```diff
-       Mv = new os.rO;
+       iS = new Cx.hj;
```

#### 924. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7152` → after: `L7010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7010) · [Before (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7152)

```diff
-         this.Ca = ss, this.modelId = Qs, this.toLocalId = fs, this.drawnPos = new os.rO, this.drawnRotation = new os.Quaternion, this.drawn = !1, this.perch = null, this.easeFromMs = -1 / 0, this.easing = !1, this.fromPos = new os.rO, this.fromRotation = new os.Quaternion
+         this.xX = xx, this.modelId = Hx, this.toLocalId = Ox, this.drawnPos = new Cx.hj, this.drawnRotation = new Cx.Quaternion, this.drawn = !1, this.perch = null, this.easeFromMs = -1 / 0, this.easing = !1, this.fromPos = new Cx.hj, this.fromRotation = new Cx.Quaternion
```

#### 925. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7156` → after: `L7014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7014) · [Before (L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7156)

```diff
-         (null === ss || void 0 === ss ? void 0 : ss.MD) !== (null === (Qs = this.perch) || void 0 === Qs ? void 0 : Qs.MD) && this.drawn && (this.fromPos.RJ(this.drawnPos), this.fromRotation.RJ(this.drawnRotation), this.easeFromMs = this.Ca.kp, this.easing = !0), this.perch = ss
+         (null === xx || void 0 === xx ? void 0 : xx.ih) !== (null === (Hx = this.perch) || void 0 === Hx ? void 0 : Hx.ih) && this.drawn && (this.fromPos.xR(this.drawnPos), this.fromRotation.xR(this.drawnRotation), this.easeFromMs = this.xX.gR, this.easing = !0), this.perch = xx
```

#### 926. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7166` → after: `L7024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7024) · [Before (L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7166)

```diff
-         const Ts = (this.Ca.kp - this.easeFromMs) / 250;
+         const rx = (this.xX.gR - this.easeFromMs) / 250;
```

#### 927. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7169` → after: `L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7027) · [Before (L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7169)

```diff
-           os.rO.LerpToRef(this.fromPos, this.drawnPos, ss, this.drawnPos), os.Quaternion.SlerpToRef(this.fromRotation, this.drawnRotation, ss, this.drawnRotation)
+           Cx.hj.LerpToRef(this.fromPos, this.drawnPos, xx, this.drawnPos), Cx.Quaternion.SlerpToRef(this.fromRotation, this.drawnRotation, xx, this.drawnRotation)
```

#### 928. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7175-L7177` → after: `L7033-L7035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7033-L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7033-L7035) · [Before (L7175-L7177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7175-L7177)

```diff
-         const ws = this.toLocalId(ss.MD),
-           Ds = null !== (fs = null === (Ts = this.Ca.YC.MTs(ws)) || void 0 === Ts ? void 0 : Ts.lV) && void 0 !== fs ? fs : null,
-           Ks = this.Ca.jH.KV;
+         const Kx = this.toLocalId(xx.ih),
+           hx = null !== (Ox = null === (rx = this.xX.kF.Irx(Kx)) || void 0 === rx ? void 0 : rx.KV) && void 0 !== Ox ? Ox : null,
+           cx = this.xX.yo.rV;
```

#### 929. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7182-L7183` → after: `L7040-L7041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7040-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7040-L7041) · [Before (L7182-L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7182-L7183)

```diff
-         os.rO.TransformNormalFromFloatsToRef(0, 1, 0, Fs, Bv), os.rO.TransformNormalFromFloatsToRef(0, 0, -1, Fs, Ov), os.Quaternion.FromLookDirectionLHToRef(Ov.normalize(), Bv.normalize(), av), os.rO.TransformCoordinatesFromFloatsToRef(0, .5625, 0, Fs, this.drawnPos), Mv.set(ss. … [truncated]
-         const [vs, Us, Hs] = this.Ca.za;
+         Cx.hj.TransformNormalFromFloatsToRef(0, 1, 0, tx, SS), Cx.hj.TransformNormalFromFloatsToRef(0, 0, -1, tx, DS), Cx.Quaternion.FromLookDirectionLHToRef(DS.normalize(), SS.normalize(), tS), Cx.hj.TransformCoordinatesFromFloatsToRef(0, .5625, 0, tx, this.drawnPos), iS.set(xx. … [truncated]
+         const [Sx, Dx, ox] = this.xX.NX;
```

#### 930. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7189` → after: `L7047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7047) · [Before (L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7189)

```diff
-         this.Ca = ss, this.models = new Set, this.cosmeticLoads = new Set, this.brokenCosmetics = new Set, this.typeClips = new Map, this.ctx = {
+         this.xX = xx, this.models = new Set, this.cosmeticLoads = new Set, this.brokenCosmetics = new Set, this.typeClips = new Map, this.ctx = {
```

#### 931. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7198` → after: `L7056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7056) · [Before (L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7198)

```diff
-           ss.frame++, ss.lit = this.Ca.jH.rA, ss.offset = this.Ca.za, ss.timeS = this.Ca.kp / 1e3;
+           xx.frame++, xx.lit = this.xX.yo.cN, xx.offset = this.xX.NX, xx.timeS = this.xX.gR / 1e3;
```

#### 932. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7204` → after: `L7062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7062) · [Before (L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7204)

```diff
-           of Object.values(Uv.o)) this.loadCosmetic(Qs)
+           of Object.values(cS.i)) this.loadCosmetic(Hx)
```

#### 933. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7208` → after: `L7066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7066) · [Before (L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7208)

```diff
-         const Ts = this.Ca.jH.KV;
+         const rx = this.xX.yo.rV;
```

#### 934. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7211` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7069) · [Before (L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7211)

```diff
-         const Ds = (0, rs.l)(ss, Qs, !1),
+         const hx = (0, Mx.m)(xx, Hx, !1),
```

#### 935. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7216` → after: `L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7074) · [Before (L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7216)

```diff
-         const ls = null !== (fs = Fv.d[ss].meshMetadata.modelYRotationOffset) && void 0 !== fs ? fs : 0;
+         const Jx = null !== (Ox = KS.d[xx].meshMetadata.modelYRotationOffset) && void 0 !== Ox ? Ox : 0;
```

#### 936. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7223` → after: `L7081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7081) · [Before (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7223)

```diff
-         const Ts = (0, vv.h)(ss, void 0);
+         const rx = (0, hS.g)(xx, void 0);
```

#### 937. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7225-L7226` → after: `L7083-L7084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7083-L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7083-L7084) · [Before (L7225-L7226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7225-L7226)

```diff
-         const ws = this.Ca.jH.KV,
-           Ds = `${ss}|${Uv.e}`;
+         const Kx = this.xX.yo.rV,
+           hx = `${xx}|${cS.d}`;
```

#### 938. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7228-L7230` → after: `L7086-L7088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7086-L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7086-L7088) · [Before (L7228-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7228-L7230)

```diff
-             const Ts = [fs, ...fs.getChildTransformNodes()].find((ss => ss.name === Uv.e));
-             if (!Ts) return console.error(`Cosmetic model ${Qs} has no ${Uv.e} node`), !1;
-             const ws = ss.jH.KV;
+             const rx = [Ox, ...Ox.getChildTransformNodes()].find((xx => xx.name === cS.d));
+             if (!rx) return console.error(`Cosmetic model ${Hx} has no ${cS.d} node`), !1;
+             const Kx = xx.yo.rV;
```

#### 939. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7232` → after: `L7090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7090) · [Before (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7232)

```diff
-               gH: 4,
+               ji: 4,
```

#### 940. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7241-L7242` → after: `L7099-L7100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7099-L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7099-L7100) · [Before (L7241-L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7241-L7242)

```diff
-             }), (0, fQ.p)(fs), ws.setPickableForType(Qs, !1);
-             for (const Ds of Ts.getChildMeshes()) Ds.material && ss.jH.GV(Ds);
+             }), (0, xH.t)(Ox), Kx.setPickableForType(Hx, !1);
+             for (const hx of rx.getChildMeshes()) hx.material && xx.yo.oV(hx);
```

#### 941. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7244` → after: `L7102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7102) · [Before (L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7244)

```diff
-           }(this.Ca, Ds, Ts)) return this.brokenCosmetics.add(ss), null;
+           }(this.xX, hx, rx)) return this.brokenCosmetics.add(xx), null;
```

#### 942. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7247` → after: `L7105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7105) · [Before (L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7247)

```diff
-         ls || (ls = new Hv.g(ws, Ds, (0, Hv.p)(ws, Ks)), this.typeClips.set(Ds, ls)), ws.setScale(Ks, Qs, Qs, Qs), ws.set(Ks, "aOpacity", 1), ws.set(Ks, "aOverlayColour", 0, 0, 0, 0), ws.set(Ks, "aHueColour", 0, 0, 0, 0), ws.set(Ks, "aLightLevels", sQ.c), ws.setPickable(Ks, !1),  … [truncated]
+         Jx || (Jx = new JS.g(Kx, hx, (0, JS.m)(Kx, cx)), this.typeClips.set(hx, Jx)), Kx.setScale(cx, Hx, Hx, Hx), Kx.set(cx, "aOpacity", 1), Kx.set(cx, "aOverlayColour", 0, 0, 0, 0), Kx.set(cx, "aHueColour", 0, 0, 0, 0), Kx.set(cx, "aLightLevels", yx.d), Kx.setPickable(cx, !1),  … [truncated]
```

#### 943. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7250` → after: `L7108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7108) · [Before (L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7250)

```diff
-           perch: new yv(this.Ca, Ks, fs)
+           perch: new XS(this.xX, cx, Ox)
```

#### 944. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7257` → after: `L7115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7115) · [Before (L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7257)

```diff
-         this.cosmeticLoads.has(ss) || (this.cosmeticLoads.add(ss), (0, vv.d)(this.Ca, ss, void 0, {
+         this.cosmeticLoads.has(xx) || (this.cosmeticLoads.add(xx), (0, hS.e)(this.xX, xx, void 0, {
```

#### 945. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7261` → after: `L7119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7119) · [Before (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7261)

```diff
-           this.brokenCosmetics.add(ss), console.error(`Failed to load cosmetic model ${ss}:`, Qs)
+           this.brokenCosmetics.add(xx), console.error(`Failed to load cosmetic model ${xx}:`, Hx)
```

#### 946. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7265` → after: `L7123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7123) · [Before (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7265)

```diff
-         const ws = new nv(this.Ca, ss, Qs, fs, Ts, (ss => {
+         const Kx = new jS(this.xX, xx, Hx, Ox, rx, (xx => {
```

#### 947. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7268` → after: `L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7126) · [Before (L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7268)

```diff
-         return 0 === this.models.size && this.Ca.on("beforeRender", this.onBeforeRender), this.models.add(ws), ws
+         return 0 === this.models.size && this.xX.on("beforeRender", this.onBeforeRender), this.models.add(Kx), Kx
```

#### 948. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7274` → after: `L7132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7132) · [Before (L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7274)

```diff
-         this.models.delete(ss) && 0 === this.models.size && this.Ca.off("beforeRender", this.onBeforeRender)
+         this.models.delete(xx) && 0 === this.models.size && this.xX.off("beforeRender", this.onBeforeRender)
```

#### 949. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7279` → after: `L7137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7137) · [Before (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7279)

```diff
-         this.Ca = ss, this.id = Qs, this.yawOffset = fs, this.cosmetic = Ts, this.writeLight = ws, this.onDispose = Ds, this.pos = [0, 0, 0], this.yaw = 0, this.posed = !1, this.visible = !1, this.needsPlace = !1, this.needsRelight = !1, this.placedOffset = [NaN, NaN, NaN], this. … [truncated]
+         this.xX = xx, this.id = Hx, this.yawOffset = Ox, this.cosmetic = rx, this.writeLight = Kx, this.onDispose = hx, this.pos = [0, 0, 0], this.yaw = 0, this.posed = !1, this.visible = !1, this.needsPlace = !1, this.needsRelight = !1, this.placedOffset = [NaN, NaN, NaN], this. … [truncated]
```

#### 950. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7282` → after: `L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7140) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7282)

```diff
-         this.nO || (this.posed && ss[0] === this.pos[0] && ss[1] === this.pos[1] && ss[2] === this.pos[2] || (this.pos[0] = ss[0], this.pos[1] = ss[1], this.pos[2] = ss[2], this.needsRelight = !0), this.yaw = Qs, this.posed = !0, this.needsPlace = !0)
+         this.wI || (this.posed && xx[0] === this.pos[0] && xx[1] === this.pos[1] && xx[2] === this.pos[2] || (this.pos[0] = xx[0], this.pos[1] = xx[1], this.pos[2] = xx[2], this.needsRelight = !0), this.yaw = Hx, this.posed = !0, this.needsPlace = !0)
```

#### 951. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7285` → after: `L7143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7143) · [Before (L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7285)

```diff
-         if (!this.nO && ss !== this.visible) {
+         if (!this.wI && xx !== this.visible) {
```

#### 952. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7293-L7295` → after: `L7151-L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7151-L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7151-L7153) · [Before (L7293-L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7293-L7295)

```diff
-         if (this.nO || ss === this.clip) return;
-         const ws = this.Ca.jH.KV;
-         null === (Qs = this.playing) || void 0 === Qs || Qs.writeRest(ws, this.id), this.clip = ss, this.playing = null === ss ? null : null !== (fs = null === (Ts = this.cosmetic) || void 0 === Ts ? void 0 : Ts.clips.get(ss)) && void 0 !== fs ? fs : null
+         if (this.wI || xx === this.clip) return;
+         const Kx = this.xX.yo.rV;
+         null === (Hx = this.playing) || void 0 === Hx || Hx.writeRest(Kx, this.id), this.clip = xx, this.playing = null === xx ? null : null !== (Ox = null === (rx = this.cosmetic) || void 0 === rx ? void 0 : rx.clips.get(xx)) && void 0 !== Ox ? Ox : null
```

#### 953. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7299` → after: `L7157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7157) · [Before (L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7299)

```diff
-         this.nO || (null === (Qs = this.cosmetic) || void 0 === Qs || Qs.perch.set(ss), this.needsPlace = !0)
+         this.wI || (null === (Hx = this.cosmetic) || void 0 === Hx || Hx.perch.set(xx), this.needsPlace = !0)
```

#### 954. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7302` → after: `L7160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7160) · [Before (L7302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7302)

```diff
-         this.nO || (this.nO = !0, this.Ca.jH.KV.delete(this.id), this.onDispose(this))
+         this.wI || (this.wI = !0, this.xX.yo.rV.delete(this.id), this.onDispose(this))
```

#### 955. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7306-L7307` → after: `L7164-L7165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7164-L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7164-L7165) · [Before (L7306-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7306-L7307)

```diff
-         const fs = this.Ca.jH.KV;
-         if (!(this.visible && this.posed)) return void(this.needsPlace && (fs.JG(this.id, !1), this.needsPlace = !1));
+         const Ox = this.xX.yo.rV;
+         if (!(this.visible && this.posed)) return void(this.needsPlace && (Ox.aY(this.id, !1), this.needsPlace = !1));
```

#### 956. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7325` → after: `L7183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7183) · [Before (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7325)

```diff
-           fs.JG(this.id, !0), this.needsPlace = !1
+           Ox.aY(this.id, !0), this.needsPlace = !1
```

#### 957. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7330` → after: `L7188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7188) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7330)

```diff
-         const [ss, Qs, fs] = this.pos, Ts = (0, sQ.g)(this.Ca, [ss, Qs + .25, fs]), {
+         const [xx, Hx, Ox] = this.pos, rx = (0, yx.g)(this.xX, [xx, Hx + .25, Ox]), {
```

#### 958. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7341` → after: `L7199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7199) · [Before (L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7341)

```diff
-     var Nv = fs(40791);
+     var NS = Ox(41106);
```

#### 959. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7344` → after: `L7202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7202) · [Before (L7344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7344)

```diff
-     class jv extends Nv.c {
+     class TS extends NS.e {
```

#### 960. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7346` → after: `L7204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7204) · [Before (L7346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7346)

```diff
-         super(), this.gH = ss, this.queue = void 0, this.length = 0, this.cursor = 0, this.speed = 0, this.queue = new Float32Array(4 * ss)
+         super(), this.ji = xx, this.queue = void 0, this.length = 0, this.cursor = 0, this.speed = 0, this.queue = new Float32Array(4 * xx)
```

#### 961. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7353` → after: `L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7211) · [Before (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7353)

```diff
-         if (this.cursor >= this.length) return this.speed = 0, void os.rO.TransformCoordinatesFromFloatsToRef(0, -1e3, 0, ss, Qs);
+         if (this.cursor >= this.length) return this.speed = 0, void Cx.hj.TransformCoordinatesFromFloatsToRef(0, -1e3, 0, xx, Hx);
```

#### 962. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7355` → after: `L7213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7213) · [Before (L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7355)

```diff
-         this.cursor++, this.speed = this.queue[ws + 3], os.rO.TransformCoordinatesFromFloatsToRef(this.queue[ws], this.queue[ws + 1], this.queue[ws + 2], ss, Qs)
+         this.cursor++, this.speed = this.queue[Kx + 3], Cx.hj.TransformCoordinatesFromFloatsToRef(this.queue[Kx], this.queue[Kx + 1], this.queue[Kx + 2], xx, Hx)
```

#### 963. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7366` → after: `L7224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7224) · [Before (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7366)

```diff
-     var Cv = fs(41207);
+     var aS = Ox(41515);
```

#### 964. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7371-L7375` → after: `L7229-L7233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7229-L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7229-L7233) · [Before (L7371-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7371-L7375)

```diff
-         this.Ca = ss, this.system = Qs, this.onFree = ws, this.box = void 0, this.points = null, this.boxAt = new os.rO, this.pointsAt = new os.rO, this.lifeMs = void 0, this.gH = void 0, this.stopTimer = null, this.stopAt = 0, this.running = !1, this.idle = !0, this.stopped = !1 … [truncated]
-         const Fs = null !== (Ds = fs.dir1) && void 0 !== Ds ? Ds : kv,
-           vs = null !== (Ks = fs.dir2) && void 0 !== Ks ? Ks : kv,
-           Us = null !== (ls = Ts.half) && void 0 !== ls ? ls : [0, 0, 0];
-         this.box = Qs.createBoxEmitter(new os.rO(Fs[0], Fs[1], Fs[2]), new os.rO(vs[0], vs[1], vs[2]), new os.rO(-Us[0], -Us[1], -Us[2]), new os.rO(Us[0], Us[1], Us[2])), this.boxAt.set(Ts.pos[0], Ts.pos[1], Ts.pos[2]), Qs.emitter = this.boxAt, Qs.manualEmitCount = 0, Qs.onAnimat … [truncated]
+         this.xX = xx, this.system = Hx, this.onFree = Kx, this.box = void 0, this.points = null, this.boxAt = new Cx.hj, this.pointsAt = new Cx.hj, this.lifeMs = void 0, this.ji = void 0, this.stopTimer = null, this.stopAt = 0, this.running = !1, this.idle = !0, this.stopped = !1 … [truncated]
+         const tx = null !== (hx = Ox.dir1) && void 0 !== hx ? hx : PS,
+           Sx = null !== (cx = Ox.dir2) && void 0 !== cx ? cx : PS,
+           Dx = null !== (Jx = rx.half) && void 0 !== Jx ? Jx : [0, 0, 0];
+         this.box = Hx.createBoxEmitter(new Cx.hj(tx[0], tx[1], tx[2]), new Cx.hj(Sx[0], Sx[1], Sx[2]), new Cx.hj(-Dx[0], -Dx[1], -Dx[2]), new Cx.hj(Dx[0], Dx[1], Dx[2])), this.boxAt.set(rx.pos[0], rx.pos[1], rx.pos[2]), Hx.emitter = this.boxAt, Hx.manualEmitCount = 0, Hx.onAnimat … [truncated]
```

#### 965. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7379` → after: `L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7237) · [Before (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7379)

```diff
-         }, (0, Is.s)(ss, Qs), this.setEmitRate(fs.emitRate)
+         }, (0, mx.v)(xx, Hx), this.setEmitRate(Ox.emitRate)
```

#### 966. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7382` → after: `L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7240) · [Before (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7382)

```diff
-         this.stopped || (this.boxAt.set(ss[0], ss[1], ss[2]), Qs && (this.box.minEmitBox.set(-Qs[0], -Qs[1], -Qs[2]), this.box.maxEmitBox.set(Qs[0], Qs[1], Qs[2])), (0, Is.s)(this.Ca, this.system))
+         this.stopped || (this.boxAt.set(xx[0], xx[1], xx[2]), Hx && (this.box.minEmitBox.set(-Hx[0], -Hx[1], -Hx[2]), this.box.maxEmitBox.set(Hx[0], Hx[1], Hx[2])), (0, mx.v)(this.xX, this.system))
```

#### 967. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7385` → after: `L7243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7243) · [Before (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7385)

```diff
-         this.stopped || (this.system.emitRate = ss, ss > 0 && (this.useBox(), this.system.manualEmitCount = -1, this.clearStopTimer(), this.start(), (0, Is.s)(this.Ca, this.system)))
+         this.stopped || (this.system.emitRate = xx, xx > 0 && (this.useBox(), this.system.manualEmitCount = -1, this.clearStopTimer(), this.start(), (0, mx.v)(this.xX, this.system)))
```

#### 968. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7392` → after: `L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7250) · [Before (L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7392)

```diff
-         const Ts = this.points ??= new jv(this.gH);
+         const rx = this.points ??= new TS(this.ji);
```

#### 969. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7397` → after: `L7255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7255) · [Before (L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7397)

```diff
-           ls = Math.min(fs, Ts.gH - Ts.length);
+           Jx = Math.min(Ox, rx.ji - rx.length);
```

#### 970. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7420` → after: `L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7278) · [Before (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7420)

```diff
-         (0, Is.s)(this.Ca, this.system), this.start(), this.system.emitRate > 0 || this.stopAfterLifetime()
+         (0, mx.v)(this.xX, this.system), this.start(), this.system.emitRate > 0 || this.stopAfterLifetime()
```

#### 971. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7439` → after: `L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7297) · [Before (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7439)

```diff
-         this.Ca = ss, this.live = new Set, this.textures = new Map
+         this.xX = xx, this.live = new Set, this.textures = new Map
```

#### 972. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7442` → after: `L7300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7300) · [Before (L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7442)

```diff
-         return this.Ca.jH.Rm().particlesEnabled
+         return this.xX.yo.qL().particlesEnabled
```

#### 973. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7447` → after: `L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7305) · [Before (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7447)

```diff
-           ws = this.Ca.jH.mV(`game|${Ts}`, ss.gH);
+           Kx = this.xX.yo.RV(`game|${rx}`, xx.ji);
```

#### 974. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7449` → after: `L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7307) · [Before (L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7449)

```diff
-         const Ds = new hv(this.Ca, ws, ss, Qs, (ss => {
+         const hx = new zS(this.xX, Kx, xx, Hx, (xx => {
```

#### 975. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7455` → after: `L7313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7313) · [Before (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7455)

```diff
-         (0, us.l)(this.Ca, ss)
+         (0, Qx.o)(this.xX, xx)
```

#### 976. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7458` → after: `L7316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7316) · [Before (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7458)

```diff
-         "critical" === ss && (0, us.j)(this.Ca, us.n, [Qs[0], Qs[1], Qs[2]], fs)
+         "critical" === xx && (0, Qx.l)(this.xX, Qx.q, [Hx[0], Hx[1], Hx[2]], Ox)
```

#### 977. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7463` → after: `L7321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7321) · [Before (L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7463)

```diff
-         for (const ss of this.textures.values())(0, Ns.F)(ss);
+         for (const xx of this.textures.values())(0, ax.D)(xx);
```

#### 978. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7467` → after: `L7325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7325) · [Before (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7467)

```diff
-         const fs = "string" === typeof ss ? `${ss}|${Qs?"mips":"flat"}` : `|${ss.kind}`;
+         const Ox = "string" === typeof xx ? `${xx}|${Hx?"mips":"flat"}` : `|${xx.kind}`;
```

#### 979. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7470-L7471` → after: `L7328-L7329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7328-L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7328-L7329) · [Before (L7470-L7471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7470-L7471)

```diff
-           const ws = this.Ca.jH.Rm();
-           Ts = "string" === typeof ss ? (0, Ns.v)(ws, (0, As.h)(ss), Qs) : function(ss) {
+           const Kx = this.xX.yo.qL();
+           rx = "string" === typeof xx ? (0, ax.w)(Kx, (0, jx.f)(xx), Hx) : function(xx) {
```

#### 980. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7477` → after: `L7335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7335) · [Before (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7477)

```diff
-                 samplingMode: Ns.h.nearest,
+                 samplingMode: ax.l.nearest,
```

#### 981. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7480-L7481` → after: `L7338-L7339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7338-L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7338-L7339) · [Before (L7480-L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7480-L7481)

```diff
-               Ts = (0, Gs.m)(ss, "smokePuff", fs),
-               ws = (0, Gs.k)(Ts);
+               rx = (0, zx.i)(xx, "smokePuff", Ox),
+               Kx = (0, zx.h)(rx);
```

#### 982. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7484` → after: `L7342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7342) · [Before (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7484)

```diff
-             })), (0, Gs.I)(Ts, !0, !1), (0, Ns.V)(Ts), Ts
+             })), (0, zx.Y)(rx, !0, !1), (0, ax.P)(rx), rx
```

#### 983. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7493-L7494` → after: `L7351-L7352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7351-L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7351-L7352) · [Before (L7493-L7494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7493-L7494)

```diff
-         this.Ca = ss, this.node = null, this.material = null, this.look = "", this.offset = 0, this.slide = ss => {
-           this.offset = (this.offset + Math.min(ss, 250) / 1e3 * 1.2 * Lv) % 1, (0, Gs.A)(this.material, -this.offset)
+         this.xX = xx, this.node = null, this.material = null, this.look = "", this.offset = 0, this.slide = xx => {
+           this.offset = (this.offset + Math.min(xx, 250) / 1e3 * 1.2 * YS) % 1, (0, zx.J)(this.material, -this.offset)
```

#### 984. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7499-L7500` → after: `L7357-L7358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7357-L7358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7357-L7358) · [Before (L7499-L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7499-L7500)

```diff
-         const Qs = this.Ca.jH,
-           fs = (0, ns.k)(Qs, "routeChevrons", function(ss) {
+         const Hx = this.xX.yo,
+           Ox = (0, Tx.r)(Hx, "routeChevrons", function(xx) {
```

#### 985. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7508` → after: `L7366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7366) · [Before (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7508)

```diff
-                 as = Fs[1] - fs + .04,
+                 ix = tx[1] - Ox + .04,
```

#### 986. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7513` → after: `L7371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7371) · [Before (L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7513)

```diff
-               ws.push(Hs - .5 * vs + Os, as, Bs - .5 * Us + As), ws.push(Hs - .5 * vs - Os, as, Bs - .5 * Us - As), ws.push(Hs + .5 * vs + Os, as, Bs + .5 * Us + As), ws.push(Hs + .5 * vs - Os, as, Bs + .5 * Us - As), Ds.push(0, Ms, 1, Ms, 0, ys, 1, ys), Ks.push(es, es + 1, es +  … [truncated]
+               Kx.push(ox - .5 * Sx + Ix, ix, Xx - .5 * Dx + jx), Kx.push(ox - .5 * Sx - Ix, ix, Xx - .5 * Dx - jx), Kx.push(ox + .5 * Sx + Ix, ix, Xx + .5 * Dx + jx), Kx.push(ox + .5 * Sx - Ix, ix, Xx + .5 * Dx - jx), hx.push(0, Nx, 1, Nx, 0, Ax, 1, Ax), cx.push(fx, fx + 1, fx +  … [truncated]
```

#### 987. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7520` → after: `L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7378) · [Before (L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7520)

```diff
-         fs.material = this.materialFor(ss.colour, ss.alpha), fs.iA = !1, fs.receiveShadows = !1, fs.JO = !0, Qs.EA(fs, !1, ss.cells[0].pos), this.node = fs, this.Ca.on("afterRender", this.slide)
+         Ox.material = this.materialFor(xx.colour, xx.alpha), Ox.XN = !1, Ox.receiveShadows = !1, Ox.Kj = !0, Hx.jN(Ox, !1, xx.cells[0].pos), this.node = Ox, this.xX.on("afterRender", this.slide)
```

#### 988. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7527` → after: `L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7385) · [Before (L7527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7527)

```diff
-         this.node && (this.Ca.off("afterRender", this.slide), this.node.dispose(), this.node = null)
+         this.node && (this.xX.off("afterRender", this.slide), this.node.dispose(), this.node = null)
```

#### 989. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7530` → after: `L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7388) · [Before (L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7530)

```diff
-         const fs = `${ss} ${Qs}`;
+         const Ox = `${xx} ${Hx}`;
```

#### 990. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7532` → after: `L7390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7390) · [Before (L7532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7532)

```diff
-         this.material && this.look === fs || (null === (Ts = this.material) || void 0 === Ts || Ts.dispose(!0, !0), this.material = VF(this.Ca.jH.Rm(), ss, Qs), this.look = fs);
+         this.material && this.look === Ox || (null === (rx = this.material) || void 0 === rx || rx.dispose(!0, !0), this.material = et(this.xX.yo.qL(), xx, Hx), this.look = Ox);
```

#### 991. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7536` → after: `L7394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7394) · [Before (L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7536)

```diff
-     var tv = fs(38725);
+     var uS = Ox(39091);
```

#### 992. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7547-L7548` → after: `L7405-L7406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7405-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7405-L7406) · [Before (L7547-L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7547-L7548)

```diff
-         this.target.heading = Ts, this.target.pitch = ws, (0, tv.p)([ss[0], ss[1], ss[2]], this.target);
-         const Ds = Qs > 0 ? Qs : 0;
+         this.target.heading = rx, this.target.pitch = Kx, (0, uS.o)([xx[0], xx[1], xx[2]], this.target);
+         const hx = Hx > 0 ? Hx : 0;
```

#### 993. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7552` → after: `L7410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7410) · [Before (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7552)

```diff
-           heading: (0, tv.C)(Ts, this.target.heading),
+           heading: (0, uS.B)(rx, this.target.heading),
```

#### 994. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7575` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7433) · [Before (L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7575)

```diff
-         this.Ca = ss, this.followsPlayer = Qs, this.now = fs, this.turn = new Jv, this.by = [0, 0], this.listening = !1, this.onFrame = () => {
+         this.xX = xx, this.followsPlayer = Hx, this.now = Ox, this.turn = new dS, this.by = [0, 0], this.listening = !1, this.onFrame = () => {
```

#### 995. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7580-L7581` → after: `L7438-L7439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7438-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7438-L7439) · [Before (L7580-L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7580-L7581)

```diff
-             } = this.Ca;
-           Qs.heading = (0, tv.z)(Qs.heading + this.by[0]), Qs.pitch = (0, tv.h)(Qs.pitch + this.by[1]), Qs.K9(), ss || this.stopListening()
+             } = this.xX;
+           Hx.heading = (0, uS.z)(Hx.heading + this.by[0]), Hx.pitch = (0, uS.i)(Hx.pitch + this.by[1]), Hx.rxx(), xx || this.stopListening()
```

#### 996. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7587-L7588` → after: `L7445-L7446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7445-L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7445-L7446) · [Before (L7587-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7587-L7588)

```diff
-         } = this.Ca;
-         this.followsPlayer() && this.turn.start(ss, Qs, this.now(), fs.heading, fs.pitch) && (this.listening || (this.listening = !0, this.Ca.on("beforeInputs", this.onFrame)))
+         } = this.xX;
+         this.followsPlayer() && this.turn.start(xx, Hx, this.now(), Ox.heading, Ox.pitch) && (this.listening || (this.listening = !0, this.xX.on("beforeInputs", this.onFrame)))
```

#### 997. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7594` → after: `L7452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7452) · [Before (L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7594)

```diff
-         this.listening && (this.listening = !1, this.Ca.off("beforeInputs", this.onFrame))
+         this.listening && (this.listening = !1, this.xX.off("beforeInputs", this.onFrame))
```

#### 998. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7597` → after: `L7455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7455) · [Before (L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7597)

```diff
-     var uv = fs(39616);
+     var bS = Ox(39968);
```

#### 999. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7600` → after: `L7458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7458) · [Before (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7600)

```diff
-         this.particles = void 0, this.meshes = void 0, this.pools = void 0, this.routeChevrons = void 0, this.entityPresentation = void 0, this.mobModels = void 0, this.cameraFar = void 0, this.cameraTurn = void 0, this.particles = new Zv(ss), this.meshes = new Qv(ss), this.pools … [truncated]
+         this.particles = void 0, this.meshes = void 0, this.pools = void 0, this.routeChevrons = void 0, this.entityPresentation = void 0, this.mobModels = void 0, this.cameraFar = void 0, this.cameraTurn = void 0, this.particles = new WS(xx), this.meshes = new kt(xx), this.pools … [truncated]
```

#### 1000. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7603` → after: `L7461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7461) · [Before (L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7603)

```diff
-         return Boolean(As.d.getModelOverride(ss))
+         return Boolean(jx.c.getModelOverride(xx))
```

#### 1001. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7635-L7639` → after: `L7493-L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7493-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7493-L7497) · [Before (L7635-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7635-L7639)

```diff
-     var pv = fs(1461),
-       xv = fs(5484),
-       qv = fs(41075),
-       mv = fs(2010),
-       iv = fs(1982);
+     var QS = Ox(1602),
+       mS = Ox(5533),
+       sS = Ox(41372),
+       nS = Ox(2179),
+       lS = Ox(2148);
```

#### 1002. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7763` → after: `L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7621) · [Before (L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7763)

```diff
-         super(`${Vv.name} has been mutated during iteration`)
+         super(`${eS.name} has been mutated during iteration`)
```

#### 1003. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7774-L7775` → after: `L7632-L7633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7632-L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7632-L7633) · [Before (L7774-L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7774-L7775)

```diff
-         const Ds = (0, Rs.e)().blockDataOwner.getBlockData(ss[0], ss[1], ss[2]),
-           Ks = null !== (Qs = null === Ds || void 0 === Ds || null === (fs = Ds.persisted) || void 0 === fs || null === (Ts = fs.shared) || void 0 === Ts ? void 0 : Ts.passkeyLastUpdated) && void 0 !== Qs ? Qs : 0;
+         const hx = (0, Zx.b)().blockDataOwner.getBlockData(xx[0], xx[1], xx[2]),
+           cx = null !== (Hx = null === hx || void 0 === hx || null === (Ox = hx.persisted) || void 0 === Ox || null === (rx = Ox.shared) || void 0 === rx ? void 0 : rx.passkeyLastUpdated) && void 0 !== Hx ? Hx : 0;
```

#### 1004. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7785-L7793` → after: `L7643-L7651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7643-L7651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7643-L7651) · [Before (L7785-L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7785-L7793)

```diff
-     var Rv = fs(41217),
-       Pv = fs(41237),
-       ov = fs(41239),
-       Sv = fs(5459),
-       sU = fs(5546),
-       QU = fs(1452),
-       fU = fs(41244),
-       TU = fs(5473),
-       wU = fs(5419);
+     var wS = Ox(41523),
+       BS = Ox(41549),
+       ZS = Ox(41556),
+       gS = Ox(5508),
+       CS = Ox(5593),
+       kS = Ox(1595),
+       yS = Ox(41564),
+       vS = Ox(5521),
+       xD = Ox(5471);
```

#### 1005. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7796-L7798` → after: `L7654-L7656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7654-L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7654-L7656) · [Before (L7796-L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7796-L7798)

```diff
-         this.Ca = ss, this.temporaryThirdPersonTimeout = null, this.startedTemporaryThirdPersonFromFirstPerson = !1, this.locked = !1, this.lockedZoom = 0, this.deferredZoom = null, this.deferredThirdPersonEndsAt = null, this.thirdPersonHeld = !1, this.zoomKeysHeld = new Set, thi … [truncated]
-           const fs = this.Ca.camera.Y_;
-           this.Ca.YC.WTs(this.Ca.qm).cameraZoomChanged(Qs, ss), 0 !== fs && 0 === this.Ca.camera.Y_ && this.disableFrontFacing()
+         this.xX = xx, this.temporaryThirdPersonTimeout = null, this.startedTemporaryThirdPersonFromFirstPerson = !1, this.locked = !1, this.lockedZoom = 0, this.deferredZoom = null, this.deferredThirdPersonEndsAt = null, this.thirdPersonHeld = !1, this.zoomKeysHeld = new Set, thi … [truncated]
+           const Ox = this.xX.camera.e_;
+           this.xX.kF.Vrx(this.xX.sL).cameraZoomChanged(Hx, xx), 0 !== Ox && 0 === this.xX.camera.e_ && this.disableFrontFacing()
```

#### 1006. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7800` → after: `L7658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7658) · [Before (L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7800)

```diff
-         const Qs = Ms.k.subscribe("SwapCameraZoom", (() => {
+         const Hx = Nx.j.subscribe("SwapCameraZoom", (() => {
```

#### 1007. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7810` → after: `L7668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7668) · [Before (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7810)

```diff
-           this.endTemporaryThirdPerson(), this.Ca.camera.S_.reset(), Ms.k.unsubscribe(Qs), fs(), Ts()
+           this.endTemporaryThirdPerson(), this.xX.camera.R_.reset(), Nx.j.unsubscribe(Hx), Ox(), rx()
```

#### 1008. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7818` → after: `L7676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7676) · [Before (L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7818)

```diff
-         if (ss) return this.endTemporaryThirdPerson(), this.disableFrontFacing(), this.lockedZoom = this.Ca.camera.Y_, void(this.locked = !0);
+         if (xx) return this.endTemporaryThirdPerson(), this.disableFrontFacing(), this.lockedZoom = this.xX.camera.e_, void(this.locked = !0);
```

#### 1009. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7829` → after: `L7687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7687) · [Before (L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7829)

```diff
-         return this.locked ? null !== (ss = null === (Qs = this.deferredZoom) || void 0 === Qs ? void 0 : Qs.zoom) && void 0 !== ss ? ss : this.lockedZoom : this.Ca.camera.Y_
+         return this.locked ? null !== (xx = null === (Hx = this.deferredZoom) || void 0 === Hx ? void 0 : Hx.zoom) && void 0 !== xx ? xx : this.lockedZoom : this.xX.camera.e_
```

#### 1010. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7835-L7836` → after: `L7693-L7694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7693-L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7693-L7694) · [Before (L7835-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7835-L7836)

```diff
-             const ss = this.Ca.YC.getState(this.Ca.qm, "cameraShake").frontFacing;
-             if (!(0 === this.Ca.camera.Y_ && !ss)) return;
+             const xx = this.xX.kF.getState(this.xX.sL, "cameraShake").frontFacing;
+             if (!(0 === this.xX.camera.e_ && !xx)) return;
```

#### 1011. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7848` → after: `L7706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7706) · [Before (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7848)

```diff
-         Qs ? this.zoomKeysHeld.add(ss) : this.zoomKeysHeld.delete(ss), this.Ca.YC.getState(this.Ca.qm, "playerCameraAdjustment").zoomKeyPressed = this.zoomKeysHeld.size > 0, Qs && !this.Ca.aG.canUseZoomKey && Ms.k.oU("showBottomMessage", {
+         Hx ? this.zoomKeysHeld.add(xx) : this.zoomKeysHeld.delete(xx), this.xX.kF.getState(this.xX.sL, "playerCameraAdjustment").zoomKeyPressed = this.zoomKeysHeld.size > 0, Hx && !this.xX.rY.canUseZoomKey && Nx.j.ao("showBottomMessage", {
```

#### 1012. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7862` → after: `L7720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7720) · [Before (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7862)

```diff
-         const Qs = ss - this.Ca.camera.Y_;
+         const Hx = xx - this.xX.camera.e_;
```

#### 1013. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7870-L7871` → after: `L7728-L7729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7728-L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7728-L7729) · [Before (L7870-L7871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7870-L7871)

```diff
-         const Qs = this.Ca.camera.Y_;
-         ss < 0 ? this.Ca.camera.Y_ = 0 : ss > (this.Ca.aG.maxPlayerZoom || 10) ? this.Ca.camera.Y_ = this.Ca.aG.maxPlayerZoom || 10 : this.Ca.camera.Y_ = ss, this.onCameraZoomSet(Qs, ss)
+         const Hx = this.xX.camera.e_;
+         xx < 0 ? this.xX.camera.e_ = 0 : xx > (this.xX.rY.maxPlayerZoom || 10) ? this.xX.camera.e_ = this.xX.rY.maxPlayerZoom || 10 : this.xX.camera.e_ = xx, this.onCameraZoomSet(Hx, xx)
```

#### 1014. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7874` → after: `L7732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7732) · [Before (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7874)

```diff
-         this.Ca.YC.WTs(this.Ca.qm).shouldChangeCameraZoom(ss) && (0 === this.Ca.camera.Y_ && 1 === ss ? ss++ : 2 === this.Ca.camera.Y_ && -1 === ss && ss--, this.setCameraZoomNoValidation(this.Ca.camera.Y_ + ss))
+         this.xX.kF.Vrx(this.xX.sL).shouldChangeCameraZoom(xx) && (0 === this.xX.camera.e_ && 1 === xx ? xx++ : 2 === this.xX.camera.e_ && -1 === xx && xx--, this.setCameraZoomNoValidation(this.xX.camera.e_ + xx))
```

#### 1015. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7877` → after: `L7735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7735) · [Before (L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7877)

```diff
-         this.locked || (this.Ca.YC.getState(this.Ca.qm, "cameraShake").frontFacing ? (this.disableFrontFacing(), this.setCameraZoom(0)) : 0 === this.Ca.camera.Y_ ? this.setCameraZoom(this.Ca.aG.zoomOutDistance || 3) : (this.setCameraZoom(this.Ca.aG.zoomOutDistance || 3), 0 !== th … [truncated]
+         this.locked || (this.xX.kF.getState(this.xX.sL, "cameraShake").frontFacing ? (this.disableFrontFacing(), this.setCameraZoom(0)) : 0 === this.xX.camera.e_ ? this.setCameraZoom(this.xX.rY.zoomOutDistance || 3) : (this.setCameraZoom(this.xX.rY.zoomOutDistance || 3), 0 !== th … [truncated]
```

#### 1016. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7880` → after: `L7738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7738) · [Before (L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7880)

```diff
-         this.Ca.YC.getState(this.Ca.qm, "cameraShake").frontFacing = !1, this.Ca.camera.TM[0] = 0, this.Ca.camera.TM[1] = 0, this.Ca.camera.TM[2] = 0
+         this.xX.kF.getState(this.xX.sL, "cameraShake").frontFacing = !1, this.xX.camera.dN[0] = 0, this.xX.camera.dN[1] = 0, this.xX.camera.dN[2] = 0
```

#### 1017. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7883` → after: `L7741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7741) · [Before (L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7883)

```diff
-         this.Ca.YC.getState(this.Ca.qm, "cameraShake").frontFacing = !0, this.Ca.camera.TM[0] = Math.PI, this.Ca.camera.TM[1] = 0, this.Ca.camera.TM[2] = Math.PI
+         this.xX.kF.getState(this.xX.sL, "cameraShake").frontFacing = !0, this.xX.camera.dN[0] = Math.PI, this.xX.camera.dN[1] = 0, this.xX.camera.dN[2] = Math.PI
```

#### 1018. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7886` → after: `L7744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7744) · [Before (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7886)

```diff
-         this.Ca.YC.WTs(this.Ca.qm).cameraZoomSet(ss, Qs), Ms.k.oU("cameraZoomSet", this.Ca.camera.Y_), 0 === this.Ca.camera.Y_ && this.disableFrontFacing()
+         this.xX.kF.Vrx(this.xX.sL).cameraZoomSet(xx, Hx), Nx.j.ao("cameraZoomSet", this.xX.camera.e_), 0 === this.xX.camera.e_ && this.disableFrontFacing()
```

#### 1019. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7889-L7890` → after: `L7747-L7748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7747-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7747-L7748) · [Before (L7889-L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7889-L7890)

```diff
-     var KU = fs(38664),
-       lU = fs(41246);
+     var OD = Ox(39024),
+       rD = Ox(41570);
```

#### 1020. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7900` → after: `L7758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7758) · [Before (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7900)

```diff
-         this.Ca = ss, this.pointerLockWrapper = Qs, this.active = !1, this.hasPoint = !1, this.clientX = 0, this.clientY = 0, this.tapListener = null, this.onPointerMove = ss => {
+         this.xX = xx, this.pointerLockWrapper = Hx, this.active = !1, this.hasPoint = !1, this.clientX = 0, this.clientY = 0, this.tapListener = null, this.onPointerMove = xx => {
```

#### 1021. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7904` → after: `L7762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7762) · [Before (L7904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7904)

```diff
-           "mouse" !== ss.pointerType ? "pen" !== ss.pointerType && !BU(ss) || !this.Ca.container.element.contains(ss.target) || (0, KU.j)(ss.target) || null === (Qs = this.tapListener) || void 0 === Qs || Qs.call(this, ss.clientX, ss.clientY) : this.followPoint(ss.clientX, ss.cli … [truncated]
+           "mouse" !== xx.pointerType ? "pen" !== xx.pointerType && !SD(xx) || !this.xX.container.element.contains(xx.target) || (0, OD.i)(xx.target) || null === (Hx = this.tapListener) || void 0 === Hx || Hx.call(this, xx.clientX, xx.clientY) : this.followPoint(xx.clientX, xx.cli … [truncated]
```

#### 1022. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7908` → after: `L7766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7766) · [Before (L7908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7908)

```diff
-         ss !== this.active && (this.active = ss, this.Ca.container.WE(!ss), ss ? (window.addEventListener("pointermove", this.onPointerMove), window.addEventListener("pointerdown", this.onPointerDown), this.pointerLockWrapper.requestFreeCursor(HU)) : (window.removeEventListener(" … [truncated]
+         xx !== this.active && (this.active = xx, this.xX.container.pB(!xx), xx ? (window.addEventListener("pointermove", this.onPointerMove), window.addEventListener("pointerdown", this.onPointerDown), this.pointerLockWrapper.requestFreeCursor(JD)) : (window.removeEventListener(" … [truncated]
```

#### 1023. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7920` → after: `L7778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7778) · [Before (L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7920)

```diff
-         const Ts = this.Ca.container.canvas.getBoundingClientRect();
+         const rx = this.xX.container.canvas.getBoundingClientRect();
```

#### 1024. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7934` → after: `L7792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7792) · [Before (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7934)

```diff
-       return "mouse" === ss.pointerType || !YK.d.get("isTouchScreen")
+       return "mouse" === xx.pointerType || !Ec.b.get("isTouchScreen")
```

#### 1025. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7936-L7939` → after: `L7794-L7797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7794-L7797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7794-L7797) · [Before (L7936-L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7936-L7939)

```diff
-     var OU = fs(7614),
-       AU = fs(2207),
-       MU = fs(41251),
-       yU = fs(41151);
+     var DD = Ox(7779),
+       oD = Ox(2379),
+       iD = Ox(41573),
+       XD = Ox(41449);
```

#### 1026. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7942` → after: `L7800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7800) · [Before (L7942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7942)

```diff
-         this.Ca = ss, this.enabled = !1, this.movesFlyIt = !1, this.canUsefreeCam = !1, this.blocked = !1, this.tickHandler = null, this.inputs = {
+         this.xX = xx, this.enabled = !1, this.movesFlyIt = !1, this.canUsefreeCam = !1, this.blocked = !1, this.tickHandler = null, this.inputs = {
```

#### 1027. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7952-L7953` → after: `L7810-L7811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7810-L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7810-L7811) · [Before (L7952-L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7952-L7953)

```diff
-         }, this.flyAccel = new OU.e, this.flyVertMoveDir = 0, this.toggles = new hl.f((ss => {
-           this.canUsefreeCam = ss, this.enabled && !this.canUsefreeCam && this.JG(!1), Ms.k.oU("freeCameraChanged")
+         }, this.flyAccel = new DD.e, this.flyVertMoveDir = 0, this.toggles = new PJ.h((xx => {
+           this.canUsefreeCam = xx, this.enabled && !this.canUsefreeCam && this.aY(!1), Nx.j.ao("freeCameraChanged")
```

#### 1028. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7955` → after: `L7813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7813) · [Before (L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7955)

```diff
-         const Qs = Ms.k.subscribe("userContextUpdated", (ss => {
+         const Hx = Nx.j.subscribe("userContextUpdated", (xx => {
```

#### 1029. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7959` → after: `L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7817) · [Before (L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7959)

```diff
-           Ms.k.unsubscribe(Qs), this.JG(!1);
+           Nx.j.unsubscribe(Hx), this.aY(!1);
```

#### 1030. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7976` → after: `L7834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7834) · [Before (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7976)

```diff
-         this.JG(!this.enabled)
+         this.aY(!this.enabled)
```

#### 1031. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7980` → after: `L7838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7838) · [Before (L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7980)

```diff
-         return this.panelMovesFly() || this.enabled && !(null === (ss = this.Ca.bloxd.client) || void 0 === ss || !ss.isReplayMode())
+         return this.panelMovesFly() || this.enabled && !(null === (xx = this.xX.bloxd.client) || void 0 === xx || !xx.isReplayMode())
```

#### 1032. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7986` → after: `L7844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7844) · [Before (L7986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7986)

```diff
-         ss ? (this.JG(!0), this.enabled && !this.movesFlyIt && (this.movesFlyIt = !0, Ms.k.oU("freeCameraChanged"))) : this.movesFlyIt && this.JG(!1)
+         xx ? (this.aY(!0), this.enabled && !this.movesFlyIt && (this.movesFlyIt = !0, Nx.j.ao("freeCameraChanged"))) : this.movesFlyIt && this.aY(!1)
```

#### 1033. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7989` → after: `L7847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7847) · [Before (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L7989)

```diff
-         ss !== this.blocked && (this.blocked = ss, ss && this.JG(!1), Ms.k.oU("freeCameraChanged"))
+         xx !== this.blocked && (this.blocked = xx, xx && this.aY(!1), Nx.j.ao("freeCameraChanged"))
```

#### 1034. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8007` → after: `L7865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7865) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8007)

```diff
-         for (const Ts of AU.k) {
+         for (const rx of oD.n) {
```

#### 1035. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8009` → after: `L7867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7867) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8009)

```diff
-           if (null !== (fs = AU.s[Ts]) && void 0 !== fs && fs.includes(Qs)) return !0
+           if (null !== (Ox = oD.v[rx]) && void 0 !== Ox && Ox.includes(Hx)) return !0
```

#### 1036. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8014` → after: `L7872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7872) · [Before (L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8014)

```diff
-         (uv.c.isCameraDetachedFromPlayer(this.Ca) || uv.c.detachCamera(this.Ca)) && (this.tickHandler = ss => {
+         (bS.e.isCameraDetachedFromPlayer(this.xX) || bS.e.detachCamera(this.xX)) && (this.tickHandler = xx => {
```

#### 1037. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8016` → after: `L7874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7874) · [Before (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8016)

```diff
-         }, this.Ca.on("renderTickBegin", this.tickHandler), this.enabled = !0, this.notifyStateChanged(!0))
+         }, this.xX.on("renderTickBegin", this.tickHandler), this.enabled = !0, this.notifyStateChanged(!0))
```

#### 1038. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8020-L8022` → after: `L7878-L7880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7878-L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7878-L7880) · [Before (L8020-L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8020-L8022)

```diff
-         this.tickHandler && (this.Ca.off("renderTickBegin", this.tickHandler), this.tickHandler = null), !uv.c.isCameraDetachedFromPlayer(this.Ca) || null !== (ss = this.Ca.bloxd.client) && void 0 !== ss && ss.isReplayMode() || uv.c.reattachCamera(this.Ca), this.clearMovementInpu … [truncated]
-         const fs = null !== (Qs = this.Ca.bloxd.client) && void 0 !== Qs && Qs.isReplayMode() ? void 0 : this.Ca.YC.STs();
-         for (const Ts of ["forward", "backward", "left", "right"]) fs && this.Ca.inputs.state[Ts] && (fs[Ts] = !0);
+         this.tickHandler && (this.xX.off("renderTickBegin", this.tickHandler), this.tickHandler = null), !bS.e.isCameraDetachedFromPlayer(this.xX) || null !== (xx = this.xX.bloxd.client) && void 0 !== xx && xx.isReplayMode() || bS.e.reattachCamera(this.xX), this.clearMovementInpu … [truncated]
+         const Ox = null !== (Hx = this.xX.bloxd.client) && void 0 !== Hx && Hx.isReplayMode() ? void 0 : this.xX.kF.Crx();
+         for (const rx of ["forward", "backward", "left", "right"]) Ox && this.xX.inputs.state[rx] && (Ox[rx] = !0);
```

#### 1039. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8049` → after: `L7907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7907) · [Before (L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8049)

```diff
-         if ((null === (Qs = this.Ca.bloxd.client) || void 0 === Qs || !Qs.isReplayMode()) && !this.Ca.YC.gTs(this.Ca.qm).isAlive) return void this.JG(!1);
+         if ((null === (Hx = this.xX.bloxd.client) || void 0 === Hx || !Hx.isReplayMode()) && !this.xX.kF.qrx(this.xX.sL).isAlive) return void this.aY(!1);
```

#### 1040. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8052-L8053` → after: `L7910-L7911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7910-L7911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7910-L7911) · [Before (L8052-L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8052-L8053)

```diff
-           ws = Ts * this.Ca.qM,
-           Ds = this.Ca.camera.heading,
+           Kx = rx * this.xX.KA,
+           hx = this.xX.camera.heading,
```

#### 1041. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8064-L8065` → after: `L7922-L7923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7922-L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7922-L7923) · [Before (L8064-L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8064-L8065)

```diff
-         const as = Math.sqrt(Fs * Fs + vs * vs),
-           Bs = as > 0;
+         const ix = Math.sqrt(tx * tx + Sx * Sx),
+           Xx = ix > 0;
```

#### 1042. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8070` → after: `L7928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7928) · [Before (L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8070)

```diff
-         const Ms = (0, OU.i)(this.flyAccel, Bs, Os, As, ws);
+         const Nx = (0, DD.k)(this.flyAccel, Xx, Ix, jx, Kx);
```

#### 1043. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8072` → after: `L7930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7930) · [Before (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8072)

```diff
-         const ys = 12 * (1 + this.flyAccel.mT);
+         const Ax = 12 * (1 + this.flyAccel.lr);
```

#### 1044. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8076` → after: `L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7934) · [Before (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8076)

```diff
-           const ss = (as > 1 ? 1 / as : 1) * ys * Ts;
+           const xx = (ix > 1 ? 1 / ix : 1) * Ax * rx;
```

#### 1045. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8081-L8082` → after: `L7939-L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7939-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7939-L7940) · [Before (L8081-L8082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8081-L8082)

```diff
-         const cs = this.Ca.YC.oN(this.Ca.camera.q_);
-         this.Ca.YC.setPosition(this.Ca.camera.q_, [cs[0] + es, cs[1] + Ns, cs[2] + ns])
+         const Px = this.xX.kF.fW(this.xX.camera.Q_);
+         this.xX.kF.setPosition(this.xX.camera.Q_, [Px[0] + fx, Px[1] + ax, Px[2] + Tx])
```

#### 1046. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8086` → after: `L7944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7944) · [Before (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8086)

```diff
-         Ms.k.oU("freeCameraChanged"), (0, MU.b)(ss), null !== (Qs = this.Ca.bloxd.client) && void 0 !== Qs && Qs.isReplayMode() && Ms.k.oU("replayViewer|uiRefresh")
+         Nx.j.ao("freeCameraChanged"), (0, iD.b)(xx), null !== (Hx = this.xX.bloxd.client) && void 0 !== Hx && Hx.isReplayMode() && Nx.j.ao("replayViewer|uiRefresh")
```

#### 1047. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8089-L8096` → after: `L7947-L7954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7947-L7954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7947-L7954) · [Before (L8089-L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8089-L8096)

```diff
-     var nU = fs(2110),
-       NU = fs(41260),
-       cU = fs(41273),
-       GU = fs(39611),
-       jU = fs(39649),
-       CU = fs(41265),
-       kU = fs(41007),
-       hU = fs(795);
+     var jD = Ox(2282),
+       ND = Ox(41575),
+       AD = Ox(41596),
+       fD = Ox(39964),
+       TD = Ox(39995),
+       aD = Ox(41588),
+       PD = Ox(41321),
+       zD = Ox(882);
```

#### 1048. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8100-L8102` → after: `L7958-L7960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7958-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7958-L7960) · [Before (L8100-L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8100-L8102)

```diff
-       ws.heading = Qs + ss.TM[1] + (Ts ? ss.cameraRotationOffset[1] : 0);
-       const Ds = fs + ss.TM[0] + (Ts ? ss.cameraRotationOffset[0] : 0);
-       (0, tv.p)((0, tv.f)(ws.heading, Ds, ZU), ws)
+       Kx.heading = Hx + xx.dN[1] + (rx ? xx.cameraRotationOffset[1] : 0);
+       const hx = Ox + xx.dN[0] + (rx ? xx.cameraRotationOffset[0] : 0);
+       (0, uS.o)((0, uS.f)(Kx.heading, hx, WD), Kx)
```

#### 1049. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8108` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7966) · [Before (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8108)

```diff
-       es().set(dU, ws[0], ws[1], 0), es().oA(dU, dU, es().ZERO, ss.UH + ss.TM[2] + Ks[2]), es().RA(dU, dU, es().ZERO, fs + ss.TM[0] + Ks[0]), es().PA(dU, dU, es().ZERO, Qs + ss.TM[1] + Ks[1]), es().add(Ds, Ds, dU)
+       fx().set(FD, Kx[0], Kx[1], 0), fx().zN(FD, FD, fx().ZERO, xx.eo + xx.dN[2] + cx[2]), fx().nX(FD, FD, fx().ZERO, Ox + xx.dN[0] + cx[0]), fx().cj(FD, FD, fx().ZERO, Hx + xx.dN[1] + cx[1]), fx().add(hx, hx, FD)
```

#### 1050. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8114` → after: `L7972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7972) · [Before (L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8114)

```diff
-       return uv.c.copyReattachedTargetPosition(ss, JU) ? ss.camera.N9(JU, Qs, fs, uv.c.getSavedZoomDistance(ss), Ts) : null
+       return bS.e.copyReattachedTargetPosition(xx, dD) ? xx.camera.Kxx(dD, Hx, Ox, bS.e.getSavedZoomDistance(xx), rx) : null
```

#### 1051. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8118` → after: `L7976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7976) · [Before (L8118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8118)

```diff
-       return (0, CU.e)(ss) ? (0, is.c)(ss) : null
+       return (0, aD.d)(xx) ? (0, px.c)(xx) : null
```

#### 1052. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8122` → after: `L7980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7980) · [Before (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8122)

```diff
-         this.Ca = ss, this.view = Qs, this.pickEntity = fs, this.defaultPose = (0, lU.i)(), this.feet = [0, 0, 0], this.aim = [0, 0, 0], this.localFrom = [0, 0, 0], this.pastBlocks = [0, 0, 0], this.cameraHiddenPlayer = null, this.pickTargetedBlock = (ss, Qs, fs) => this.pickDist … [truncated]
+         this.xX = xx, this.view = Hx, this.pickEntity = Ox, this.defaultPose = (0, rD.l)(), this.feet = [0, 0, 0], this.aim = [0, 0, 0], this.localFrom = [0, 0, 0], this.pastBlocks = [0, 0, 0], this.cameraHiddenPlayer = null, this.pickTargetedBlock = (xx, Hx, Ox) => this.pickDist … [truncated]
```

#### 1053. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8125-L8126` → after: `L7983-L7984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7983-L7984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7983-L7984) · [Before (L8125-L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8125-L8126)

```diff
-             Ks = this.Ca.jH.KV,
-             ls = null === this.cameraHiddenPlayer ? null : null !== (Ts = null === (ws = this.Ca.YC.MTs(this.cameraHiddenPlayer)) || void 0 === ws ? void 0 : ws.lV) && void 0 !== Ts ? Ts : null,
+             cx = this.xX.yo.rV,
+             Jx = null === this.cameraHiddenPlayer ? null : null !== (rx = null === (Kx = this.xX.kF.Irx(this.cameraHiddenPlayer)) || void 0 === Kx ? void 0 : Kx.KV) && void 0 !== rx ? rx : null,
```

#### 1054. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8131` → after: `L7989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7989) · [Before (L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8131)

```diff
-             return null !== (vs = this.pickEntity(ss, Qs, null !== Ds && void 0 !== Ds ? Ds : fs)) && void 0 !== vs ? vs : Ds
+             return null !== (Sx = this.pickEntity(xx, Hx, null !== hx && void 0 !== hx ? hx : Ox)) && void 0 !== Sx ? Sx : hx
```

#### 1055. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8135` → after: `L7993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7993) · [Before (L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8135)

```diff
-         }, this.isUntargeted = ss => !this.Ca.jfs(ss)
+         }, this.isUntargeted = xx => !this.xX.POx(xx)
```

#### 1056. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8138` → after: `L7996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L7996) · [Before (L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8138)

```diff
-         return this.Ca.Jm
+         return this.xX.dL
```

#### 1057. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8142` → after: `L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8000) · [Before (L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8142)

```diff
-         return null !== Qs && this.Ca.YC.E_(Qs) ? (0, TF.getDrawnPosition)(this.Ca, Qs, this.feet) : null
+         return null !== Hx && this.xX.kF.n_(Hx) ? (0, yJ.getDrawnPosition)(this.xX, Hx, this.feet) : null
```

#### 1058. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8147-L8148` → after: `L8005-L8006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8005-L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8005-L8006) · [Before (L8147-L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8147-L8148)

```diff
-           return ss.YC.E_(Qs) ? ((0, TF.getDrawnPosition)(ss, Qs, fs), null !== ss.bloxd.getLifeformType(Qs) && (fs[1] += ss.bloxd.getLifeformEyeHeight(Qs)), fs) : null
-         }(this.Ca, Qs, this.aim)
+           return xx.kF.n_(Hx) ? ((0, yJ.getDrawnPosition)(xx, Hx, Ox), null !== xx.bloxd.getLifeformType(Hx) && (Ox[1] += xx.bloxd.getLifeformEyeHeight(Hx)), Ox) : null
+         }(this.xX, Hx, this.aim)
```

#### 1059. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8153` → after: `L8011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8011) · [Before (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8153)

```diff
-         return null === Ds ? null : Ds === this.Ca.qm ? this.view.heading : null !== (Qs = null !== (fs = null === (Ts = (0, ol.getCaughtUpMeshRotation)(this.Ca, Ds)) || void 0 === Ts ? void 0 : Ts.renderRotation[1]) && void 0 !== fs ? fs : null === (ws = this.Ca.YC.GTs(Ds)) || v … [truncated]
+         return null === hx ? null : hx === this.xX.sL ? this.view.heading : null !== (Hx = null !== (Ox = null === (rx = (0, BJ.getCaughtUpMeshRotation)(this.xX, hx)) || void 0 === rx ? void 0 : rx.renderRotation[1]) && void 0 !== Ox ? Ox : null === (Kx = this.xX.kF.Prx(hx)) || v … [truncated]
```

#### 1060. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8158` → after: `L8016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8016) · [Before (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8158)

```diff
-         return null === Ts || Ts === this.Ca.qm || null === this.Ca.bloxd.getLifeformType(Ts) ? null : null !== (Qs = null === (fs = this.Ca.YC.GTs(Ts)) || void 0 === fs ? void 0 : fs.cameraPitch) && void 0 !== Qs ? Qs : null
+         return null === rx || rx === this.xX.sL || null === this.xX.bloxd.getLifeformType(rx) ? null : null !== (Hx = null === (Ox = this.xX.kF.Prx(rx)) || void 0 === Ox ? void 0 : Ox.cameraPitch) && void 0 !== Hx ? Hx : null
```

#### 1061. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8163-L8165` → after: `L8021-L8023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8021-L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8021-L8023) · [Before (L8163-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8163-L8165)

```diff
-         if (null === Ts || Ts === this.Ca.qm || null === this.Ca.bloxd.getLifeformType(Ts)) return null;
-         const ws = (0, ol.getCaughtUpMeshRotation)(this.Ca, Ts);
-         return ws ? (0, ol.getRemoteTargetHeading)(this.Ca, ws) : null !== (Qs = null === (fs = this.Ca.YC.GTs(Ts)) || void 0 === fs ? void 0 : fs.heading) && void 0 !== Qs ? Qs : null
+         if (null === rx || rx === this.xX.sL || null === this.xX.bloxd.getLifeformType(rx)) return null;
+         const Kx = (0, BJ.getCaughtUpMeshRotation)(this.xX, rx);
+         return Kx ? (0, BJ.getRemoteTargetHeading)(this.xX, Kx) : null !== (Hx = null === (Ox = this.xX.kF.Prx(rx)) || void 0 === Ox ? void 0 : Ox.heading) && void 0 !== Hx ? Hx : null
```

#### 1062. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8169` → after: `L8027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8027) · [Before (L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8169)

```diff
-         if (null === fs || fs === this.Ca.qm || "Player" !== this.Ca.bloxd.getLifeformType(fs)) return null;
+         if (null === Ox || Ox === this.xX.sL || "Player" !== this.xX.bloxd.getLifeformType(Ox)) return null;
```

#### 1063. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8171` → after: `L8029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8029) · [Before (L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8171)

```diff
-           ws = this.Ca.YC.E_(fs);
+           Kx = this.xX.kF.n_(Ox);
```

#### 1064. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8174` → after: `L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8032) · [Before (L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8174)

```diff
-         return Math.abs(Qs[0] - Ts[0]) < Ds && Math.abs(Qs[2] - Ts[2]) < Ds && Qs[1] > Ts[1] && Qs[1] < Ts[1] + ws.height ? fs : null
+         return Math.abs(Hx[0] - rx[0]) < hx && Math.abs(Hx[2] - rx[2]) < hx && Hx[1] > rx[1] && Hx[1] < rx[1] + Kx.height ? Ox : null
```

#### 1065. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8178-L8180` → after: `L8036-L8038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8036-L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8036-L8038) · [Before (L8178-L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8178-L8180)

```diff
-           Ca: Ts
-         } = this, ws = Ts.camera.J9(Ts.OTs(ss, null, this.localFrom), Qs, fs);
-         return ws < fs - 1e-6 ? ws : null
+           xX: rx
+         } = this, Kx = rx.camera.hxx(rx.irx(xx, null, this.localFrom), Hx, Ox);
+         return Kx < Ox - 1e-6 ? Kx : null
```

#### 1066. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8193` → after: `L8051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8051) · [Before (L8193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8193)

```diff
-         const ws = this.Ca.aB(ss, Qs, fs, Ts);
+         const Kx = this.xX.EX(xx, Hx, Ox, rx);
```

#### 1067. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8197` → after: `L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8055) · [Before (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8197)

```diff
-         return (0, nU.s)(this.Ca.jH.sss().fov)
+         return (0, jD.A)(this.xX.yo.txx().fov)
```

#### 1068. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8200` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8058) · [Before (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8200)

```diff
-         return (0, nU.s)((0, kU.getSettingsFov)())
+         return (0, jD.A)((0, PD.getSettingsFov)())
```

#### 1069. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8203` → after: `L8061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8061) · [Before (L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8203)

```diff
-         return (0, hU.r)(this.Ca.jH.engine)
+         return (0, zD.r)(this.xX.yo.engine)
```

#### 1070. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8207` → after: `L8065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8065) · [Before (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8207)

```diff
-           Ca: ss
+           xX: xx
```

#### 1071. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8211-L8213` → after: `L8069-L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8069-L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8069-L8071) · [Before (L8211-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8211-L8213)

```diff
-         if (fs.fov = this.getDefaultFov(), uv.c.isCameraDetachedFromPlayer(ss)) return function(ss, Qs) {
-           const fs = uv.c.getPlayerFacingHeading(ss),
-             Ts = uv.c.getPlayerFacingPitch(ss),
+         if (Ox.fov = this.getDefaultFov(), bS.e.isCameraDetachedFromPlayer(xx)) return function(xx, Hx) {
+           const Ox = bS.e.getPlayerFacingHeading(xx),
+             rx = bS.e.getPlayerFacingPitch(xx),
```

#### 1072. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8216` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8074) · [Before (L8216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8216)

```diff
-           null !== ws && (ss.N7(rU, Qs.position), tU(ss.camera, fs, Ts, Ds, uv.c.getSavedRigShift(ss), Qs.position)), LU(ss.camera, fs, Ts, Ds, Qs)
+           null !== Kx && (xx.i5(GD, Hx.position), uD(xx.camera, Ox, rx, hx, bS.e.getSavedRigShift(xx), Hx.position)), YD(xx.camera, Ox, rx, hx, Hx)
```

#### 1073. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8218-L8219` → after: `L8076-L8077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8076-L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8076-L8077) · [Before (L8218-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8218-L8219)

```diff
-         const Ts = 0 !== Qs.b_;
-         return es().copy(fs.position, Qs.oN()), tU(Qs, Qs.heading, Qs.pitch, Ts, ss.jH.sss().Qss, fs.position), LU(Qs, Qs.heading, Qs.pitch, Ts, fs), fs
+         const rx = 0 !== Hx.p_;
+         return fx().copy(Ox.position, Hx.fW()), uD(Hx, Hx.heading, Hx.pitch, rx, xx.yo.txx().Sxx, Ox.position), YD(Hx, Hx.heading, Hx.pitch, rx, Ox), Ox
```

#### 1074. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8222` → after: `L8080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8080) · [Before (L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8222)

```diff
-     var xU = fs(38666);
+     var mD = Ox(39031);
```

#### 1075. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8225` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8083) · [Before (L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8225)

```diff
-         this.Ca = ss, this.tH = Qs, this.pointer = fs, this.eye = [0, 0, 0], this.ray = [0, 0, 0], this.screenPoint = [0, 0], this.lastPick = {
+         this.xX = xx, this.Ki = Hx, this.pointer = Ox, this.eye = [0, 0, 0], this.ray = [0, 0, 0], this.screenPoint = [0, 0], this.lastPick = {
```

#### 1076. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8239` → after: `L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8097) · [Before (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8239)

```diff
-         const Ts = zU(this.Ca, this.eye);
+         const rx = ED(this.xX, this.eye);
```

#### 1077. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8243` → after: `L8101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8101) · [Before (L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8243)

```diff
-             ls = null === Ks || Ks <= FU ? Ds : Ks;
+             Jx = null === cx || cx <= KD ? hx : cx;
```

#### 1078. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8245` → after: `L8103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8103) · [Before (L8245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8245)

```diff
-         }(Ts, fs, this.copyRay(), this.tH.pickCursorTarget, this.tapPoint), this.hasTapPoint = !0, this.faceTap(Ts), !0
+         }(rx, Ox, this.copyRay(), this.Ki.pickCursorTarget, this.tapPoint), this.hasTapPoint = !0, this.faceTap(rx), !0
```

#### 1079. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8249` → after: `L8107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8107) · [Before (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8249)

```diff
-           Ca: fs
+           xX: Ox
```

#### 1080. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8253` → after: `L8111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8111) · [Before (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8253)

```diff
-         if (Qs && (0, xU.l)(this.screenPoint[1])) return;
+         if (Hx && (0, mD.h)(this.screenPoint[1])) return;
```

#### 1081. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8263` → after: `L8121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8121) · [Before (L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8263)

```diff
-           if (null === Ks || Ks <= FU) return (0, lU.g)(fs, ws);
+           if (null === cx || cx <= KD) return (0, rD.i)(Ox, Kx);
```

#### 1082. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8266` → after: `L8124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8124) · [Before (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8266)

```diff
-           if (ls < UU) return (0, lU.g)(fs, ws);
+           if (Jx < cD) return (0, rD.i)(Ox, Kx);
```

#### 1083. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8268` → after: `L8126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8126) · [Before (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8268)

```diff
-         }(ws, ss, Ts, this.tH.pickCursorTarget, this.cursorAim), (0, lU.g)(ws, Ds.eye), (0, lU.g)(ss, Ds.camera), (0, lU.g)(Ts, Ds.ray), this.msSincePick = 0), EU(fs, this.cursorAim, uv.c.getPlayerFacingHeading(fs), uv.c.getPlayerFacingPitch(fs))
+         }(Kx, xx, rx, this.Ki.pickCursorTarget, this.cursorAim), (0, rD.i)(Kx, hx.eye), (0, rD.i)(xx, hx.camera), (0, rD.i)(rx, hx.ray), this.msSincePick = 0), pD(Ox, this.cursorAim, bS.e.getPlayerFacingHeading(Ox), bS.e.getPlayerFacingPitch(Ox))
```

#### 1084. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8272` → after: `L8130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8130) · [Before (L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8272)

```diff
-           Ca: Qs
+           xX: Hx
```

#### 1085. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8280` → after: `L8138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8138) · [Before (L8280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8280)

```diff
-         })(ss, this.tapPoint, this.tapAim) && EU(Qs, this.tapAim, uv.c.getPlayerFacingHeading(Qs), uv.c.getPlayerFacingPitch(Qs))
+         })(xx, this.tapPoint, this.tapAim) && pD(Hx, this.tapAim, bS.e.getPlayerFacingHeading(Hx), bS.e.getPlayerFacingPitch(Hx))
```

#### 1086. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8284` → after: `L8142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8142) · [Before (L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8284)

```diff
-           Ca: ss
+           xX: xx
```

#### 1087. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8293-L8295` → after: `L8151-L8153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8151-L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8151-L8153) · [Before (L8293-L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8293-L8295)

```diff
-             as = Math.sin(fs),
-             Bs = vs * Hs - Us * as,
-             Os = vs * as + Us * Hs,
+             ix = Math.sin(Ox),
+             Xx = Sx * ox - Dx * ix,
+             Ix = Sx * ix + Dx * ox,
```

#### 1088. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8305` → after: `L8163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8163) · [Before (L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8305)

```diff
-         }(Qs.heading + Qs.TM[1], Qs.pitch + Qs.TM[0], Qs.UH + Qs.TM[2], ss.jH.sss().fov, this.tH.getAspectRatio(), fs, Ts, this.ray)
+         }(Hx.heading + Hx.dN[1], Hx.pitch + Hx.dN[0], Hx.eo + Hx.dN[2], xx.yo.txx().fov, this.Ki.getAspectRatio(), Ox, rx, this.ray)
```

#### 1089. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8319` → after: `L8177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8177) · [Before (L8319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8319)

```diff
-       VU.heading = fs, VU.pitch = Ts, (0, tv.p)(Qs, VU), uv.c.setPlayerFacing(ss, VU.heading, VU.pitch)
+       eD.heading = Ox, eD.pitch = rx, (0, uS.o)(Hx, eD), bS.e.setPlayerFacing(xx, eD.heading, eD.pitch)
```

#### 1090. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8323` → after: `L8181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8181) · [Before (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8323)

```diff
-       return es().copy(Qs, ss.bloxd.getLifeformEyePos(ss.qm, !1))
+       return fx().copy(Hx, xx.bloxd.getLifeformEyePos(xx.sL, !1))
```

#### 1091. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8325` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8183) · [Before (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8325)

```diff
-     var YU = fs(41278);
+     var RD = Ox(41600);
```

#### 1092. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8338-L8341` → after: `L8196-L8199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8196-L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8196-L8199) · [Before (L8338-L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8338-L8341)

```diff
-         if (Ts) return this.pointedAt.heading = ss, this.pointedAt.pitch = Qs, this.heading = (0, cU.b)(this.heading, 0, 0, this.pointedAt, fs, ws), ws;
-         if (!this.hasWritten) return ws.Qq = 0, ws.wq = 0, ws.pointedAt = void 0, ws;
-         const Ds = (0, tv.C)(this.writtenHeading, ss);
-         return this.heading = (0, cU.b)(this.heading, Ds, Qs - this.writtenPitch, void 0, fs, ws), ws
+         if (rx) return this.pointedAt.heading = xx, this.pointedAt.pitch = Hx, this.heading = (0, AD.e)(this.heading, 0, 0, this.pointedAt, Ox, Kx), Kx;
+         if (!this.hasWritten) return Kx.vU = 0, Kx.hq = 0, Kx.pointedAt = void 0, Kx;
+         const hx = (0, uS.B)(this.writtenHeading, xx);
+         return this.heading = (0, AD.e)(this.heading, hx, Hx - this.writtenPitch, void 0, Ox, Kx), Kx
```

#### 1093. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8352` → after: `L8210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8210) · [Before (L8352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8352)

```diff
-       for (let as = 0; as < 3; as++) ls[as] = Qs[as] + fs[as] * Ks;
+       for (let ix = 0; ix < 3; ix++) Jx[ix] = Hx[ix] + Ox[ix] * cx;
```

#### 1094. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8364-L8365` → after: `L8222-L8223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8222-L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8222-L8223) · [Before (L8364-L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8364-L8365)

```diff
-         Us = null !== vs && vs > FU ? vs : Math.max(FU, Fs);
-       for (let as = 0; as < 3; as++) Ds[as] = ls[as] + fs[as] * Us - ss[as];
+         Dx = null !== Sx && Sx > KD ? Sx : Math.max(KD, tx);
+       for (let ix = 0; ix < 3; ix++) hx[ix] = Jx[ix] + Ox[ix] * Dx - xx[ix];
```

#### 1095. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8367` → after: `L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8225) · [Before (L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8367)

```diff
-       for (let as = 0; as < 3; as++) Ds[as] /= Hs;
+       for (let ix = 0; ix < 3; ix++) hx[ix] /= ox;
```

#### 1096. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8373` → after: `L8231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8231) · [Before (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8373)

```diff
-         ws = Math.max(-Ts, Math.min(Ts, (0, tv.C)(ss, Qs)));
+         Kx = Math.max(-rx, Math.min(rx, (0, uS.B)(xx, Hx)));
```

#### 1097. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8378-L8381` → after: `L8236-L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8236-L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8236-L8239) · [Before (L8378-L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8378-L8381)

```diff
-         this.Ca = ss, this.cameraController = Qs, this.freeCameraController = fs, this.cursor = Ts, this.tH = void 0, this.director = void 0, this.view = new bU, this.look = {
-           Qq: 0,
-           wq: 0
-         }, this.cursorAim = void 0, this.screen = void 0, this.facing = "movement", this.mouseTurns = "view", this.detached = !1, this.eye = [0, 0, 0], this.Vfs = [0, 0, 0], this.Efs = [0, 0, 0], this.rayDirection = [0, 0, 0], this.hiddenWatched = null, this.cameraPosition = [0,  … [truncated]
+         this.xX = xx, this.cameraController = Hx, this.freeCameraController = Ox, this.cursor = rx, this.Ki = void 0, this.director = void 0, this.view = new qD, this.look = {
+           vU: 0,
+           hq: 0
+         }, this.cursorAim = void 0, this.screen = void 0, this.facing = "movement", this.mouseTurns = "view", this.detached = !1, this.eye = [0, 0, 0], this.ROx = [0, 0, 0], this.UOx = [0, 0, 0], this.rayDirection = [0, 0, 0], this.hiddenWatched = null, this.cameraPosition = [0,  … [truncated]
```

#### 1098. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8398` → after: `L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8256) · [Before (L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8398)

```diff
-           "undefined" !== typeof document && "hidden" === document.visibilityState && performance.now() - this.lastFrameMs > 1e3 && ss.tH.fws([])
+           "undefined" !== typeof document && "hidden" === document.visibilityState && performance.now() - this.lastFrameMs > 1e3 && xx.Ki.vrx([])
```

#### 1099. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8400-L8401` → after: `L8258-L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8258-L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8258-L8259) · [Before (L8400-L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8400-L8401)

```diff
-         ss.on("kH", Us), Ts.listenForTaps(((Qs, fs) => {
-           this.aimAtClientPoint(Qs, fs), ss.Zfs()
+         xx.on("xi", Dx), rx.listenForTaps(((Hx, Ox) => {
+           this.aimAtClientPoint(Hx, Ox), xx.dOx()
```

#### 1100. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8403` → after: `L8261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8261) · [Before (L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8403)

```diff
-         const Hs = Ms.k.subscribe("localPlayerTeleported", (ss => {
+         const ox = Nx.j.subscribe("localPlayerTeleported", (xx => {
```

#### 1101. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8410` → after: `L8268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8268) · [Before (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8410)

```diff
-           Ks(), Ts.listenForTaps(null), Ms.k.unsubscribe(Hs), ss.off("beforeRender", ls), ss.off("afterRender", Fs), ss.off("beforePhysicsTick", vs), ss.off("kH", Us), this.release({
+           cx(), rx.listenForTaps(null), Nx.j.unsubscribe(ox), xx.off("beforeRender", Jx), xx.off("afterRender", tx), xx.off("beforePhysicsTick", Sx), xx.off("xi", Dx), this.release({
```

#### 1102. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8412` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8270) · [Before (L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8412)

```diff
-           }), this.screen.clear(), ss.tH.fws([]), this.hideWatched(null)
+           }), this.screen.clear(), xx.Ki.vrx([]), this.hideWatched(null)
```

#### 1103. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8422` → after: `L8280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8280) · [Before (L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8422)

```diff
-         const Qs = (0, cU.c)(ss);
+         const Hx = (0, AD.i)(xx);
```

#### 1104. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8436` → after: `L8294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8294) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8436)

```diff
-         if (this.lastFrameMs = performance.now(), null !== (Qs = this.Ca.bloxd.client) && void 0 !== Qs && Qs.isReplayMode()) return this.Ca.tH.fws([]), this.hideWatched(null), this.yieldToReplay(), void this.screen.clear();
+         if (this.lastFrameMs = performance.now(), null !== (Hx = this.xX.bloxd.client) && void 0 !== Hx && Hx.isReplayMode()) return this.xX.Ki.vrx([]), this.hideWatched(null), this.yieldToReplay(), void this.screen.clear();
```

#### 1105. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8439-L8442` → after: `L8297-L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8297-L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8297-L8300) · [Before (L8439-L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8439-L8442)

```diff
-         } = this.Ca;
-         this.detached || this.view.followBody(uv.c.getPlayerFacingHeading(this.Ca));
-         const Ts = uv.c.takeLookPointed(this.Ca);
-         null !== fs.I5 || null !== fs.Z5 || null === this.mouseTurns && !Ts ? (this.look.Qq = 0, this.look.wq = 0, this.look.pointedAt = void 0) : this.view.readLook(fs.heading, fs.pitch, "look" === this.mouseTurns, Ts, this.look);
+         } = this.xX;
+         this.detached || this.view.followBody(bS.e.getPlayerFacingHeading(this.xX));
+         const rx = bS.e.takeLookPointed(this.xX);
+         null !== Ox.v_ || null !== Ox.y_ || null === this.mouseTurns && !rx ? (this.look.vU = 0, this.look.hq = 0, this.look.pointedAt = void 0) : this.view.readLook(Ox.heading, Ox.pitch, "look" === this.mouseTurns, rx, this.look);
```

#### 1106. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8444` → after: `L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8302) · [Before (L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8444)

```diff
-         if (this.Ca.tH.fws(this.director.getLoadingPositions()), this.syncShownSettings(), this.screen.show(this.director.getScreenFade(), this.director.getSettings()), !ws) return this.hideWatched(null), void this.release();
+         if (this.xX.Ki.vrx(this.director.getLoadingPositions()), this.syncShownSettings(), this.screen.show(this.director.getScreenFade(), this.director.getSettings()), !Kx) return this.hideWatched(null), void this.release();
```

#### 1107. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8448` → after: `L8306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8306) · [Before (L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8448)

```diff
-         "movement" !== this.facing || Ds || this.turnBodyTowardsMovement(ss), this.cursorAim.kH(ss), this.applyPose(ws)
+         "movement" !== this.facing || hx || this.turnBodyTowardsMovement(xx), this.cursorAim.xi(xx), this.applyPose(Kx)
```

#### 1108. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8454` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8312) · [Before (L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8454)

```diff
-         return !uv.c.isCameraDetachedFromPlayer(this.Ca) && (this.setControlsLocked(!0), uv.c.detachCamera(this.Ca, {
+         return !bS.e.isCameraDetachedFromPlayer(this.xX) && (this.setControlsLocked(!0), bS.e.detachCamera(this.xX, {
```

#### 1109. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8456` → after: `L8314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8314) · [Before (L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8456)

```diff
-         }) ? (this.detached = !0, this.Ca.ly = this.Ca.bloxd.getBlockReach(this.Ca.qm), this.publishView(), !0) : (this.setControlsLocked(!1), !1))
+         }) ? (this.detached = !0, this.xX.FA = this.xX.bloxd.getBlockReach(this.xX.sL), this.publishView(), !0) : (this.setControlsLocked(!1), !1))
```

#### 1110. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8462` → after: `L8320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8320) · [Before (L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8462)

```diff
-           Ca: fs
+           xX: Ox
```

#### 1111. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8465-L8466` → after: `L8323-L8324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8323-L8324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8323-L8324) · [Before (L8465-L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8465-L8466)

```diff
-         } = fs, ws = uv.c.getPlayerFacingHeading(fs), Ds = uv.c.getPlayerFacingPitch(fs), Ks = null !== (Qs = uU(fs, ws, Ds, this.reattachedPosition)) && void 0 !== Qs ? Qs : uv.c.getSavedZoomDistance(fs);
-         this.giveUpView(), uv.c.reattachCamera(fs), Ts.b_ = Ks, Ts.heading = ws, Ts.pitch = Ds, Ts.K9(), (0, cF.s)(fs), this.setControlsLocked(!1, ss)
+         } = Ox, Kx = bS.e.getPlayerFacingHeading(Ox), hx = bS.e.getPlayerFacingPitch(Ox), cx = null !== (Hx = bD(Ox, Kx, hx, this.reattachedPosition)) && void 0 !== Hx ? Hx : bS.e.getSavedZoomDistance(Ox);
+         this.giveUpView(), bS.e.reattachCamera(Ox), rx.p_ = cx, rx.heading = Kx, rx.pitch = hx, rx.rxx(), (0, Nt.u)(Ox), this.setControlsLocked(!1, xx)
```

#### 1112. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8471` → after: `L8329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8329) · [Before (L8471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8471)

```diff
-           Ks = "follow" === Ds.mode && "eye" === Ds.anchor && null !== (Qs = Ds.target) && void 0 !== Qs ? Qs : null;
+           cx = "follow" === hx.mode && "eye" === hx.anchor && null !== (Hx = hx.target) && void 0 !== Hx ? Hx : null;
```

#### 1113. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8474` → after: `L8332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8332) · [Before (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8474)

```diff
-           for (const Us of [Ks, null !== (Fs = null === (vs = this.hiddenWatched) || void 0 === vs ? void 0 : vs.eId) && void 0 !== Fs ? Fs : null]) {
+           for (const Dx of [cx, null !== (tx = null === (Sx = this.hiddenWatched) || void 0 === Sx ? void 0 : Sx.eId) && void 0 !== tx ? tx : null]) {
```

#### 1114. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8476` → after: `L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8334) · [Before (L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8476)

```diff
-             const Qs = null === Us ? null : this.tH.getPlayerHolding(Us, ss);
+             const Hx = null === Dx ? null : this.Ki.getPlayerHolding(Dx, xx);
```

#### 1115. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8485` → after: `L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8343) · [Before (L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8485)

```diff
-         null !== this.hiddenWatched && this.hiddenWatched.noaId !== (null === (fs = ls) || void 0 === fs ? void 0 : fs.noaId) && (0, GU.setCameraForceHidden)(this.Ca, this.hiddenWatched.noaId, !1), this.hiddenWatched = ls, this.tH.cameraHiddenPlayer = null !== (Ts = null === (ws  … [truncated]
+         null !== this.hiddenWatched && this.hiddenWatched.noaId !== (null === (Ox = Jx) || void 0 === Ox ? void 0 : Ox.noaId) && (0, fD.setCameraForceHidden)(this.xX, this.hiddenWatched.noaId, !1), this.hiddenWatched = Jx, this.Ki.cameraHiddenPlayer = null !== (rx = null === (Kx  … [truncated]
```

#### 1116. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8488` → after: `L8346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8346) · [Before (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8488)

```diff
-         this.detached && (this.giveUpView(), uv.c.setFacingMode(this.Ca, "frozen"), this.setControlsLocked(!1, {
+         this.detached && (this.giveUpView(), bS.e.setFacingMode(this.xX, "frozen"), this.setControlsLocked(!1, {
```

#### 1117. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8493` → after: `L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8351) · [Before (L8493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8493)

```diff
-         this.detached = !1, this.Ca.Vfs = null, this.Ca.Efs = null, this.publishView()
+         this.detached = !1, this.xX.ROx = null, this.xX.UOx = null, this.publishView()
```

#### 1118. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8497` → after: `L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8355) · [Before (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8497)

```diff
-         this.cursor.setActive("cursor" === ss), "cursor" !== ss && this.cursorAim.forgetTap(), YK.d.get("scriptedCameraFacing") !== ss && YK.d.set({
+         this.cursor.setActive("cursor" === xx), "cursor" !== xx && this.cursorAim.forgetTap(), Ec.b.get("scriptedCameraFacing") !== xx && Ec.b.set({
```

#### 1119. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8504-L8507` → after: `L8362-L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8362-L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8362-L8365) · [Before (L8504-L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8504-L8507)

```diff
-           Ca: fs
-         } = this, Ts = fs.YC.GTs(fs.qm);
-         let ws = uv.c.getPlayerFacingHeading(fs);
-         const Ds = null !== (Qs = Ts.ridingVehicleEId) && void 0 !== Qs ? Qs : null;
+           xX: Ox
+         } = this, rx = Ox.kF.Prx(Ox.sL);
+         let Kx = bS.e.getPlayerFacingHeading(Ox);
+         const hx = null !== (Hx = rx.ridingVehicleEId) && void 0 !== Hx ? Hx : null;
```

#### 1120. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8510` → after: `L8368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8368) · [Before (L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8510)

```diff
-             const fs = ss.bloxd.getResolvedPhysicsSettings(ss.qm, ss.YC.fTs(ss.qm).physicsState);
+             const Ox = xx.bloxd.getResolvedPhysicsSettings(xx.sL, xx.kF.Hrx(xx.sL).physicsState);
```

#### 1121. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8518` → after: `L8376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8376) · [Before (L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8518)

```diff
-         uv.c.setPlayerFacing(fs, ws, (ls = uv.c.getPlayerFacingPitch(fs), Fs = ss, ls * Math.max(0, 1 - Fs / 1e3 * 8)))
+         bS.e.setPlayerFacing(Ox, Kx, (Jx = bS.e.getPlayerFacingPitch(Ox), tx = xx, Jx * Math.max(0, 1 - tx / 1e3 * 8)))
```

#### 1122. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8522` → after: `L8380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8380) · [Before (L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8522)

```diff
-           Ca: Qs
+           xX: Hx
```

#### 1123. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8526` → after: `L8384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8384) · [Before (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8526)

```diff
-         Qs.YC.setPosition(fs.q_, ss.position), fs.heading = (0, tv.z)(ss.heading), fs.pitch = (0, tv.h)(ss.pitch), fs.K9(), (0, cF.s)(Qs), Qs.jH.sss().fov = (0, nU.f)(ss.fov), this.view.noteWritten(fs.heading, fs.pitch), (0, lU.g)(ss.position, this.cameraPosition), "camera" === t … [truncated]
+         Hx.kF.setPosition(Ox.Q_, xx.position), Ox.heading = (0, uS.z)(xx.heading), Ox.pitch = (0, uS.i)(xx.pitch), Ox.rxx(), (0, Nt.u)(Hx), Hx.yo.txx().fov = (0, jD.n)(xx.fov), this.view.noteWritten(Ox.heading, Ox.pitch), (0, rD.i)(xx.position, this.cameraPosition), "camera" ===  … [truncated]
```

#### 1124. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8530` → after: `L8388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8388) · [Before (L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8530)

```diff
-           Ca: Qs
+           xX: Hx
```

#### 1125. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8534` → after: `L8392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8392) · [Before (L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8534)

```diff
-         XU(zU(Qs, this.eye), ss, (0, tv.f)(fs.heading, fs.pitch, this.rayDirection), Qs.ly, this.tH.pickTargetedBlock, this.aim), EU(Qs, this.aim, fs.heading, fs.pitch)
+         VD(ED(Hx, this.eye), xx, (0, uS.f)(Ox.heading, Ox.pitch, this.rayDirection), Hx.FA, this.Ki.pickTargetedBlock, this.aim), pD(Hx, this.aim, Ox.heading, Ox.pitch)
```

#### 1126. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8538` → after: `L8396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8396) · [Before (L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8538)

```diff
-           Ca: ss
+           xX: xx
```

#### 1127. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8540` → after: `L8398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8398) · [Before (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8540)

```diff
-         ss.Vfs = ss.OTs(zU(ss, this.eye), null, this.Vfs), ss.Efs = uv.c.copyPlayerFacingDirection(ss, this.Efs)
+         xx.ROx = xx.irx(ED(xx, this.eye), null, this.ROx), xx.UOx = bS.e.copyPlayerFacingDirection(xx, this.UOx)
```

#### 1128. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8543` → after: `L8401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8401) · [Before (L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8543)

```diff
-     var oU = fs(35516);
+     var ZD = Ox(35764);
```

#### 1129. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8550` → after: `L8408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8408) · [Before (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8550)

```diff
-       return null !== (fs = null !== (Ts = ss.inclination) && void 0 !== Ts ? Ts : null === Qs || void 0 === Qs ? void 0 : Qs.inclination) && void 0 !== fs ? fs : -.2
+       return null !== (Ox = null !== (rx = xx.inclination) && void 0 !== rx ? rx : null === Hx || void 0 === Hx ? void 0 : Hx.inclination) && void 0 !== Ox ? Ox : -.2
```

#### 1130. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8556` → after: `L8414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8414) · [Before (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8556)

```diff
-         return null !== (fs = null !== (Ts = ss.useSunPosition) && void 0 !== Ts ? Ts : null === Qs || void 0 === Qs ? void 0 : Qs.useSunPosition) && void 0 !== fs ? fs : sH
+         return null !== (Ox = null !== (rx = xx.useSunPosition) && void 0 !== rx ? rx : null === Hx || void 0 === Hx ? void 0 : Hx.useSunPosition) && void 0 !== Ox ? Ox : CD
```

#### 1131. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8561-L8562` → after: `L8419-L8420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8419-L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8419-L8420) · [Before (L8561-L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8561-L8562)

```diff
-           return null !== (fs = null !== (Ts = ss.sunPosition) && void 0 !== Ts ? Ts : null === Qs || void 0 === Qs ? void 0 : Qs.sunPosition) && void 0 !== fs ? fs : QH
-         }(ss, Qs), Ks = new os.rO(Ts, ws, Ds);
+           return null !== (Ox = null !== (rx = xx.sunPosition) && void 0 !== rx ? rx : null === Hx || void 0 === Hx ? void 0 : Hx.sunPosition) && void 0 !== Ox ? Ox : kD
+         }(xx, Hx), cx = new Cx.hj(rx, Kx, hx);
```

#### 1132. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8575` → after: `L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/110.js#L8433) · [Before (L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/110.js#L8575)

```diff
-       const ws = null !== fs && void 0 !== fs ? fs : fH(ss, Qs),
+       const Kx = null !== Ox && void 0 !== Ox ? Ox : yD(xx, Hx),
```
