# Changed — Bundle Modifications Report (Part 060 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `60 / 93` (**363** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 059](part-059.md) · [Part 061 →](part-061.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e)

#### 34. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L434` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L436) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L434)

```diff
-           fZ(`chat closed (${sZ?"sent":"not sent"}) at ${(0,GZ.c)(ZZ)} ms: open ${(0,GZ.c)(ZZ-aZ)} ms, ${pZ} keys in ${yZ} batches`)
+           ek(`chat closed (${Sk?"sent":"not sent"}) at ${(0,Tk.c)(kk)} ms: open ${(0,Tk.c)(kk-Xk)} ms, ${wk} keys in ${ik} batches`)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L436-L437` → after: `L438-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L438-L439) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L436-L437)

```diff
-       })), (0, RZ.l)((() => {
-         (0, RZ.c)() && (sZ = !0)
+       })), (0, mk.m)((() => {
+         (0, mk.d)() && (Sk = !0)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L439` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L441) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L439)

```diff
-         (0, RZ.c)() && ZZ.target instanceof HTMLElement && ZZ.target.classList.contains(wZ) && (pZ++, 0 === rZ && (NZ = performance.now(), gZ = setTimeout(IZ, mZ)), rZ++)
+         (0, mk.d)() && kk.target instanceof HTMLElement && kk.target.classList.contains(Bk) && (wk++, 0 === Gk && (Vk = performance.now(), Yk = setTimeout(dk, Ok)), Gk++)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L443` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L445) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L443)

```diff
-       }), (0, RZ.c)() && CZ(!0)
+       }), (0, mk.d)() && uk(!0)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L445-L446` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L447-L448) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L445-L446)

```diff
-     var ff = QZ(55919),
-       Qf = QZ(54694);
+     var Ce = Ck(44960),
+       Xe = Ck(54933);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L492-L495` → after: `L494-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L494-L497) · [Before (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L492-L495)

```diff
-             const QZ = [`chunks +${(0,Qf.b)(ZZ.chunksReceived,fZ.chunksReceived)} got`, `+${(0,Qf.b)(ZZ.chunksCancelled,fZ.chunksCancelled)} cancelled`];
-             ZZ.chunksStored >= 0 && QZ.push(`${ZZ.chunksStored} stored`);
-             const aZ = `jobs +${(0,Qf.b)(ZZ.jobsSent,fZ.jobsSent)} sent, +${(0,Qf.b)(ZZ.jobsDone,fZ.jobsDone)} done, ${ZZ.jobsInFlight} in flight`;
-             return `${QZ.join(", ")}; ${aZ}; workers ${ZZ.workersLive} live, ${ZZ.workersRetired} retired`
+             const Ck = [`chunks +${(0,Xe.b)(kk.chunksReceived,ek.chunksReceived)} got`, `+${(0,Xe.b)(kk.chunksCancelled,ek.chunksCancelled)} cancelled`];
+             kk.chunksStored >= 0 && Ck.push(`${kk.chunksStored} stored`);
+             const Xk = `jobs +${(0,Xe.b)(kk.jobsSent,ek.jobsSent)} sent, +${(0,Xe.b)(kk.jobsDone,ek.jobsDone)} done, ${kk.jobsInFlight} in flight`;
+             return `${Ck.join(", ")}; ${Xk}; workers ${kk.workersLive} live, ${kk.workersRetired} retired`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L508` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L510) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L508)

```diff
-         const rZ = `load ${Math.round((ZZ-this.lastMs)/1e3)}s: ${QZ.join("; ")}`;
+         const Gk = `load ${Math.round((kk-this.lastMs)/1e3)}s: ${Ck.join("; ")}`;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L525` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L527) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L525)

```diff
-         return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ZZ} other, longest ${this.longest} in ${(0,GZ.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
+         return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${kk} other, longest ${this.longest} in ${(0,Tk.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L557-L558` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L653-L654) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L557-L558)

```diff
-       const QZ = NZ.f.stack();
-       return [null !== (ZZ = null === (fZ = (0, yZ.g)(QZ)) || void 0 === fZ ? void 0 : fZ.toLowerCase()) && void 0 !== ZZ ? ZZ : null, (0, rZ.x)(QZ)].filter((ZZ => null !== ZZ)).join("+") || "none"
+       const Ck = Vk.g.stack();
+       return [null !== (kk = null === (ek = (0, ik.g)(Ck)) || void 0 === ek ? void 0 : ek.toLowerCase()) && void 0 !== kk ? kk : null, (0, Gk.x)(Ck)].filter((kk => null !== kk)).join("+") || "none"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L574` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L670) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L574)

```diff
-           })), CZ.l.subscribe("gameJoined", (() => {
+           })), uk.k.subscribe("gameJoined", (() => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L576` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L672) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L576)

```diff
-           })), CZ.l.subscribe("gamePlayable", (() => {
+           })), uk.k.subscribe("gamePlayable", (() => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L578` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L674) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L578)

```diff
-           })), (0, pZ.s)((() => {
+           })), (0, wk.z)((() => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L581` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L677) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L581)

```diff
-         }(this.longTasks, uf), this.summary = new vf, this.current = Kf(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Nf, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.starte … [truncated]
+         }(this.longTasks, ne), this.summary = new pe, this.current = le(), this.uploads = new ue, this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = xe, this.joinLines = 0, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer  … [truncated]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L588` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L684) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L588)

```diff
-           this.ahead = ZZ.headerWord(aZ.fb.Pacing) & aZ.wb.AheadMask, this.frame(fZ, QZ, sZ, GZ, ZZ.headerWord(aZ.fb.RenderUs) / 1e3, ZZ.headerWord(aZ.fb.TicksRun), pZ, ZZ.headerWord(aZ.fb.RenderPending))
+           this.ahead = kk.headerWord(Xk.ob.Pacing) & Xk.Pb.AheadMask, this.frame(ek, Ck, Sk, Tk, kk.headerWord(Xk.ob.RenderUs) / 1e3, kk.headerWord(Xk.ob.TicksRun), wk, kk.headerWord(Xk.ob.RenderPending), kk)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L605-L606` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L701-L702) · [Before (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L605-L606)

```diff
-             const aZ = [`long frame ${(0,GZ.c)(QZ.intervalMs)} ms ending at ${(0,GZ.c)(QZ.endMs)} ms: main ${(0,GZ.c)(QZ.mainMs)} (render ${(0,GZ.c)(QZ.renderMs)}, ${QZ.ticks} ticks ${(0,GZ.c)(QZ.tickMs)}), outside ${(0,GZ.c)(QZ.intervalMs-QZ.mainMs)}`, `${QZ.rafs} rafs`];
-             QZ.pendingBefore >= 0 && aZ.push(`pending ${QZ.pendingBefore} -> ${QZ.pendingAfter} (max ${QZ.pendingMax})`), aZ.push(this.longTasks.describe(QZ.endMs - QZ.intervalMs, QZ.endMs)), (0, pZ.i)("frame", aZ.join("; "))
+             const Xk = [`long frame ${(0,Tk.c)(Ck.intervalMs)} ms ending at ${(0,Tk.c)(Ck.endMs)} ms: main ${(0,Tk.c)(Ck.mainMs)} (render ${(0,Tk.c)(Ck.renderMs)}, ${Ck.ticks} ticks ${(0,Tk.c)(Ck.tickMs)}), outside ${(0,Tk.c)(Ck.intervalMs-Ck.mainMs)}`, `${Ck.rafs} rafs`];
+             Ck.pendingBefore >= 0 && Xk.push(`pending ${Ck.pendingBefore} -> ${Ck.pendingAfter} (max ${Ck.pendingMax})`), Xk.push(this.longTasks.describe(Ck.endMs - Ck.intervalMs, Ck.endMs)), null !== Ck.uploads && Xk.push(Ye(Ck.uploads)), Ve(Xk.join("; "), Ck.uploads && de(Ck.up … [truncated]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L618` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L714) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L618)

```diff
-           this.inGameSinceFlush = !1, this.summary.reset()
+           this.uploads.endJoin(kk, !0), this.inGameSinceFlush = !1, this.summary.reset()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L623` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L719) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L623)

```diff
-         this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, pZ.i)("frame", `start: ${ZZ} client, ${fZ}, dpr ${window.devicePixelRatio}, long tasks ${null!==(QZ=this.longTasks.kind)&& … [truncated]
+         this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, wk.i)("frame", `start: ${kk} client, ${ek}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Ck=this.longTasks.kind)&& … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L629` → after: `L725-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L725-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L725-L730) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L629)

```diff
-         this.startedMs = performance.now(), this.scheduleFlush()
+         let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.startedMs = performance.now(), kk && (this.joinLines = this.uploads.joined(this.startedMs, ek) <= ye ? Ae : 0), this.scheduleFlush()
+       }
+       left() {
+         this.uploads.endJoin(performance.now())
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L637` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L738) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L637)

```diff
-         this.flushTimer = setTimeout(this.flush, ZZ ? pf : Gf)
+         this.flushTimer = setTimeout(this.flush, kk ? Qe : Ke)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L640` → after: `L741-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L741-L743) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L640)

```diff
-         if (!aZ) return this.restart(), void(this.lastPending = rZ);
+         let Vk = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
+         const Yk = (0, Sk.b)(Ck);
+         if (!Xk) return this.uploads.frame(Vk, kk, Yk, !1), this.restart(), void(this.lastPending = Gk);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L642` → after: `L745-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L745-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L745-L749) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L642)

```diff
-         (0, sZ.b)(QZ) ? (this.lastDrawnStartMs >= 0 && (NZ.pendingAfter = this.lastPending, this.closeInterval(ZZ - this.lastDrawnStartMs, ZZ)), this.lastDrawnStartMs = ZZ, Cf(NZ).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this … [truncated]
+         if (Yk) {
+           const ek = this.lastDrawnStartMs >= 0;
+           ek && (dk.pendingAfter = this.lastPending, this.closeInterval(kk - this.lastDrawnStartMs, kk)), this.lastDrawnStartMs = kk, Re(dk).pendingBefore = this.lastPending, this.uploads.drawn(ek), this.summary.undrawn.drawn()
+         } else this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Ck, ek - this.lastDrawnStartMs, this.ahead);
+         this.uploads.frame(Vk, kk, Yk, !0), dk.mainMs += ek - kk, dk.renderMs += Tk, dk.ticks += wk, dk.tickMs += ik, dk.pendingMax = Math.max(dk.pendingMax, Gk), this.lastPending = Gk, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Gk)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L647` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L754) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L647)

```diff
-         QZ.frames < If && (QZ.intervals[QZ.frames] = ZZ), QZ.frames++, QZ.maxMs = Math.max(QZ.maxMs, ZZ), (0, TZ.p)(ZZ);
+         Ck.frames < Ue && (Ck.intervals[Ck.frames] = kk), Ck.frames++, Ck.maxMs = Math.max(Ck.maxMs, kk), (0, vk.v)(kk), this.uploads.closed(kk, ek);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L653` → after: `L760-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L760-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L760-L765) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L653)

```diff
-         QZ > 0 && (this.tokens = Math.min(Nf, this.tokens + QZ), this.lastRefillMs += QZ * gf), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
+         if (Ck > 0 && (this.tokens = Math.min(xe, this.tokens + Ck), this.lastRefillMs += Ck * ce), this.tokens > 0) this.tokens--;
+         else {
+           if (!(this.joinLines > 0 && this.uploads.counted() && this.uploads.inJoinWindow(ek))) return void this.summary.dropped++;
+           this.joinLines--
+         }
+         this.summary.shown++, this.waiting.push({
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L657-L658` → after: `L769-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L769-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L769-L771) · [Before (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L657-L658)

```diff
-           dueMs: performance.now() + 1e3
-         }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
+           dueMs: performance.now() + 1e3,
+           uploads: this.uploads.longFrame(kk, ek)
+         }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L663` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L776) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L663)

```diff
-         if (0 === fZ.frames) return fZ.undrawn.count > 0 && (0, pZ.i)("frame", `${ZZ}s: no frames drawn, ${fZ.undrawn.describe()}; pending max ${QZ.pendingMax}`), fZ.undrawn.count > 0;
+         if (0 === ek.frames) return ek.undrawn.count > 0 && (0, wk.i)("frame", `${kk}s: no frames drawn, ${ek.undrawn.describe()}; pending max ${Ck.pendingMax}`), ek.undrawn.count > 0;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L665-L666` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L778-L779) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L665-L666)

```diff
-           sZ = [`${fZ.frames} frames, median ${(0,GZ.c)((0,GZ.d)(aZ,.5))} p95 ${(0,GZ.c)((0,GZ.d)(aZ,.95))} max ${(0,GZ.c)(fZ.maxMs)} ms, ${fZ.slow} over 50, ${fZ.shown+fZ.dropped} over ${rf}`, `${QZ.rafs} rafs, ${fZ.undrawn.describe()}`, `main ${(0,GZ.c)(QZ.mainMs)} ms (render $ … [truncated]
-         return QZ.pendingMax >= 0 && sZ.push(`pending max ${QZ.pendingMax}`), this.ahead >= 0 && sZ.push(`${this.ahead} frames ahead`), sZ.push(`outliers ${fZ.shown} logged, ${fZ.dropped} dropped`), this.loafScripts.dropped > 0 && sZ.push(`loaf lines dropped ${this.loafScripts.dr … [truncated]
+           Sk = [`${ek.frames} frames, median ${(0,Tk.c)((0,Tk.d)(Xk,.5))} p95 ${(0,Tk.c)((0,Tk.d)(Xk,.95))} max ${(0,Tk.c)(ek.maxMs)} ms, ${ek.slow} over 50, ${ek.shown+ek.dropped} over ${Pe}`, `${Ck.rafs} rafs, ${ek.undrawn.describe()}`, `main ${(0,Tk.c)(Ck.mainMs)} ms (render $ … [truncated]
+         return Ck.pendingMax >= 0 && Sk.push(`pending max ${Ck.pendingMax}`), this.ahead >= 0 && Sk.push(`${this.ahead} frames ahead`), Sk.push(`outliers ${ek.shown} logged, ${ek.dropped} dropped`), this.loafScripts.dropped > 0 && Sk.push(`loaf lines dropped ${this.loafScripts.dr … [truncated]
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L672` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L785) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L672)

```diff
-       return zf ??= new qf, (0, TZ.B)(fZ.split(",", 1)[0]), YZ || (YZ = !0, CZ.l.subscribe("gameJoined", (() => {
+       return Ze ??= new fe, (0, vk.I)(ek.split(",", 1)[0]), tk || (tk = !0, uk.k.subscribe("gameJoined", (() => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L674-L675` → after: `L787-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L787-L788) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L674-L675)

```diff
-         })), CZ.l.subscribe("gamePlayable", (() => {
-           const ZZ = (0, UZ.d)();
+         })), uk.k.subscribe("gamePlayable", (() => {
+           const kk = (0, Dk.f)();
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L685` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L798) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L685)

```diff
-           CZ.l.subscribe("appManagerUpdated|menuStack", (aZ => {
+           uk.k.subscribe("appManagerUpdated|menuStack", (Xk => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L690` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L803) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L690)

```diff
-               Promise.resolve().then((() => QZ(39836))).then((QZ => {
+               Promise.resolve().then((() => Ck(40128))).then((Ck => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L696` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L809) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L696)

```diff
-         }(), (0, TZ.D)(), Zf(), zf.start(ZZ, fZ), zf
+         }(), (0, vk.L)(), ee(), Ze.start(kk, ek), Ze
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L699` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L812) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L699)

```diff
-   8158: (ZZ, fZ, QZ) => {
+   8391: (kk, ek, Ck) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L701` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L814) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L701)

```diff
-       c: () => CZ,
+       d: () => uk,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L703` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L816) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L703)

```diff
-       i: () => KZ
+       k: () => Kk
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L705-L706` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L818-L819) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L705-L706)

```diff
-     var aZ = QZ(7364),
-       sZ = QZ(1381);
+     var Xk = Ck(7623),
+       Sk = Ck(1386);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L714` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L827) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L714)

```diff
-       return void 0 === fZ ? null : (0, sZ.w)(fZ)
+       return void 0 === ek ? null : (0, Sk.u)(ek)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L718` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L831) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L718)

```diff
-       const fZ = (null !== ZZ && void 0 !== ZZ ? ZZ : "").trim().replace(/[\s=,:]+/g, ".").slice(0, rZ);
+       const ek = (null !== kk && void 0 !== kk ? kk : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Gk);
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L738` → after: `L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L851) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L738)

```diff
-               if (QZ === GZ) return CZ = !0, void ZZ.log(`menu line cap reached: ${GZ} lines logged this page load`);
+               if (Ck === Tk) return uk = !0, void kk.log(`menu line cap reached: ${Tk} lines logged this page load`);
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L741` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L854) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L741)

```diff
-           })(`${aZ} ${function(ZZ,fZ){const QZ=[...ZZ].filter((ZZ=>{let[,QZ]=ZZ;return fZ-QZ<=pZ})).sort(((ZZ,fZ)=>fZ[1]-ZZ[1])).map((ZZ=>{let[QZ,aZ]=ZZ;return`
+           })(`${Xk} ${function(kk,ek){const Ck=[...kk].filter((kk=>{let[,Ck]=kk;return ek-Ck<=wk})).sort(((kk,ek)=>ek[1]-kk[1])).map((kk=>{let[Ck,Xk]=kk;return`
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L747` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L860) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L747)

```diff
-             `}));return QZ.length>0?`
+             `}));return Ck.length>0?`
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L751` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L864) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L751)

```diff
-             `:"via=programmatic"}(fZ,ZZ.now())} ${(()=>{const fZ=ZZ.page();return`locked=${IZ(fZ.locked)} hidden=${IZ(fZ.hidden)} focus=${IZ(fZ.focused)}`})()}`)
+             `:"via=programmatic"}(ek,kk.now())} ${(()=>{const ek=kk.page();return`locked=${dk(ek.locked)} hidden=${dk(ek.hidden)} focus=${dk(ek.focused)}`})()}`)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L760` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L873) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L760)

```diff
-           aZ = ZZ, null === fZ && null !== ZZ ? KZ(`menu open name=${gZ(ZZ)}`) : null !== fZ && null === ZZ && KZ(`menu close name=${gZ(fZ)}`)
+           Xk = kk, null === ek && null !== kk ? Kk(`menu open name=${Yk(kk)}`) : null !== ek && null === kk && Kk(`menu close name=${Yk(ek)}`)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L766` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L879) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L766)

```diff
-           rZ = !1, aZ && KZ(`chest close to=${gZ(fZ)} menu=${gZ(ZZ.everythingMenu())} alive=${IZ(ZZ.alive())}`)
+           Gk = !1, Xk && Kk(`chest close to=${Yk(ek)} menu=${Yk(kk.everythingMenu())} alive=${dk(kk.alive())}`)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L771` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L884) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L771)

```diff
-           KZ(`chest open again=${IZ("inventory"===sZ)}`)
+           Kk(`chest open again=${dk("inventory"===Sk)}`)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L777-L800` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L890) · [Before (L777-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L777-L800)

```diff
-       return "Escape" === ZZ.key ? "escape" : (0, aZ.g)(ZZ.target) ? null : "Tab" === ZZ.key ? "tab" : "key"
-     }
-   },
-   55919: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return `hidden ${ZZ.changes} changes, ${Math.round(ZZ.hiddenMs)} ms`
-     }
-     QZ.d(fZ, {
-       c: () => sZ,
-       g: () => aZ
-     });
-     class sZ {
-       constructor() {
-         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
-       }
-       changed(ZZ) {
- ... (8 more removed lines; see GitHub link above)
+       return "Escape" === kk.key ? "escape" : (0, Xk.f)(kk.target) ? null : "Tab" === kk.key ? "tab" : "key"
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L803` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L893) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L803)

```diff
-   44831: (ZZ, fZ, QZ) => {
+   45049: (kk, ek, Ck) => {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L805-L806` → after: `L895-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L895-L896) · [Before (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L805-L806)

```diff
-       e: () => sZ,
-       i: () => aZ
+       b: () => Sk,
+       d: () => Xk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/glLookClassic.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/glLookClassic.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1c94855cf77f71e3575d6df52d206dc7d149c850b492a3c04d903a7ea514af0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/glLookClassic.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1c94855cf77f71e3575d6df52d206dc7d149c850b492a3c04d903a7ea514af0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1c94855cf77f71e3575d6df52d206dc7d149c850b492a3c04d903a7ea514af0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/glLookClassic.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/glLookClassic.js#L4)

```diff
-   45798: ZZ => {
+   45973: kk => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/glLookLow.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/glLookLow.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-17a117fe5bd0c2a37c052f66d51b3be5e73a8fd7df066cafff76d9c8e7facbcf)

#### 1. `bundles/preprod.bloxd.io/chunks/js/glLookLow.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-17a117fe5bd0c2a37c052f66d51b3be5e73a8fd7df066cafff76d9c8e7facbcfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-17a117fe5bd0c2a37c052f66d51b3be5e73a8fd7df066cafff76d9c8e7facbcf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/glLookLow.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/glLookLow.js#L4)

```diff
-   45793: ZZ => {
+   45971: kk => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L4)

```diff
-   8254: (ZZ, fZ, QZ) => {
+   8472: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L6-L8)

```diff
-       c: () => yZ,
-       e: () => NZ,
-       f: () => rZ
+       d: () => ik,
+       g: () => Vk,
+       h: () => Gk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L10-L13` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L10-L13) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L10-L13)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(23),
-       GZ = QZ(6823),
-       pZ = QZ(6829);
+     var Xk = Ck(62),
+       Sk = Ck(26),
+       Tk = Ck(7056),
+       wk = Ck(7059);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L18-L19)

```diff
-         return ZZ && (aZ.add("TouchHotbar"), aZ.toggle("TouchHotbarKeysAbove", "above" === fZ), aZ.toggle("TouchHotbarBagOnly", "bagOnly" === fZ), aZ.toggle("TouchHotbarHasBag", QZ)), (0, GZ.j)(), sZ.l.jI(pZ.c), () => {
-           aZ.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, GZ.j)(), (0, pZ.l)()
+         return kk && (Xk.add("TouchHotbar"), Xk.toggle("TouchHotbarKeysAbove", "above" === ek), Xk.toggle("TouchHotbarBagOnly", "bagOnly" === ek), Xk.toggle("TouchHotbarHasBag", Ck)), (0, Tk.g)(), Sk.k.Xd(wk.b), () => {
+           Xk.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Tk.g)(), (0, wk.r)()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L30)

```diff
-       (0, aZ.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", fZ), sZ.l.jI(pZ.c), () => {
+       (0, Xk.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", ek), Sk.k.Xd(wk.b), () => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L40)

```diff
-   8176: (ZZ, fZ, QZ) => {
+   8406: (kk, ek, Ck) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L46-L51` → after: `L46-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L46-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L46-L51) · [Before (L46-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L46-L51)

```diff
-     var aZ = QZ(20),
-       sZ = QZ(4719),
-       GZ = QZ(8185),
-       pZ = QZ(8251),
-       yZ = QZ(8254),
-       rZ = QZ(2275);
+     var Xk = Ck(21),
+       Sk = Ck(4924),
+       Tk = Ck(8414),
+       wk = Ck(8467),
+       ik = Ck(8472),
+       Gk = Ck(2417);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L66-L67` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L66-L67) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L66-L67)

```diff
-       const QZ = aZ.e.get("deathScreenShown"),
-         rZ = (0, yZ.f)(ZZ),
+       const Ck = Xk.b.get("deathScreenShown"),
+         Gk = (0, ik.h)(kk),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L70) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L70)

```diff
-           for (const sZ of ZZ.querySelectorAll(`${GZ.d}, .TouchInventoryKey`)) {
+           for (const Sk of kk.querySelectorAll(`${Tk.e}, .TouchInventoryKey`)) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L78)

```diff
-             pZ > 0 && null !== rZ && "hidden" !== fZ.getComputedStyle(sZ).visibility && QZ.set(null !== (aZ = rZ[1]) && void 0 !== aZ ? aZ : rZ[2], [Math.round(ZZ + pZ / 2), Math.round(GZ + yZ / 2), Math.round(pZ)])
+             wk > 0 && null !== Gk && "hidden" !== ek.getComputedStyle(Sk).visibility && Ck.set(null !== (Xk = Gk[1]) && void 0 !== Xk ? Xk : Gk[2], [Math.round(kk + wk / 2), Math.round(Tk + ik / 2), Math.round(wk)])
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L88)

```diff
-         inputs: `win=${gZ}x${IZ} notch=${(0,sZ.U)(aZ.e.get("notchSize"),gZ,IZ).map((ZZ=>Math.round(ZZ))).join(",")} place=${null!==rZ&&void 0!==rZ?rZ:"none"} fits=${(0,pZ.j)(ZZ)} spare=${(0,pZ.f)(ZZ,pZ.d).toFixed(1)} unit=${CZ(ZZ).toFixed(1)} dead=${QZ?"yes":"no"}`,
+         inputs: `win=${Yk}x${dk} notch=${(0,Sk.S)(Xk.b.get("notchSize"),Yk,dk).map((kk=>Math.round(kk))).join(",")} place=${null!==Gk&&void 0!==Gk?Gk:"none"} fits=${(0,wk.g)(kk)} spare=${(0,wk.f)(kk,wk.c).toFixed(1)} unit=${uk(kk).toFixed(1)} dead=${Ck?"yes":"no"}`,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L113)

```diff
-           return `${fZ}:${QZ.join(",")}`
+           return `${ek}:${Ck.join(",")}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f74e31b52847585c8766adc81681d7ce52d58b7ae256e139dab9462a009d5df9) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/hudPlaceDebug.js#L115)

```diff
-         aZ++, (0, rZ.i)("hudplace", `${GZ.inputs} keys=${NZ.join(" ")||"none"}${aZ===gZ?" (last line this page)":""}`), aZ === gZ && clearInterval(sZ)
+         Xk++, (0, Gk.i)("hudplace", `${Tk.inputs} keys=${Vk.join(" ")||"none"}${Xk===Yk?" (last line this page)":""}`), Xk === Yk && clearInterval(Sk)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L4)

```diff
-   12686: (ZZ, fZ, QZ) => {
+   12945: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L8-L18` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L8-L18) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L8-L18)

```diff
-     var aZ = QZ(12694),
-       sZ = QZ(12700),
-       GZ = QZ(12708),
-       pZ = QZ(12714),
-       yZ = QZ(12719),
-       rZ = QZ(12727),
-       NZ = QZ(12732),
-       gZ = QZ(12737),
-       IZ = QZ(12746),
-       CZ = QZ(12755),
-       KZ = QZ(12758);
+     var Xk = Ck(12951),
+       Sk = Ck(12956),
+       Tk = Ck(12965),
+       wk = Ck(12968),
+       ik = Ck(12971),
+       Gk = Ck(12976),
+       Vk = Ck(12981),
+       Yk = Ck(12983),
+       dk = Ck(12990),
+       uk = Ck(12996),
+       Kk = Ck(13002);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L21-L23)

```diff
-       chrome: sZ.c,
-       discord: GZ.d,
-       "google-play": pZ.f,
+       chrome: Sk.g,
+       discord: Tk.e,
+       "google-play": wk.c,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L25-L30` → after: `L25-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L25-L30) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L25-L30)

```diff
-       "reddit-alien": rZ.g,
-       tiktok: NZ.e,
-       twitch: gZ.d,
-       windows: IZ.f,
-       "x-twitter": CZ.e,
-       youtube: KZ.h
+       "reddit-alien": Gk.h,
+       tiktok: Vk.f,
+       twitch: Yk.f,
+       windows: dk.h,
+       "x-twitter": uk.f,
+       youtube: Kk.e
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L33)

```diff
-   12694: (ZZ, fZ) => {
+   12951: (kk, ek) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L38)

```diff
-     fZ.b = {
+     ek.d = {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L42)

```diff
-     }, fZ.f = fZ.b
+     }, ek.f = ek.d
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L44)

```diff
-   12700: (ZZ, fZ) => {
+   12956: (kk, ek) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L49)

```diff
-     fZ.b = {
+     ek.d = {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L53)

```diff
-     }, fZ.c = fZ.b
+     }, ek.g = ek.d
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L55)

```diff
-   12708: (ZZ, fZ) => {
+   12965: (kk, ek) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L60)

```diff
-     fZ.c = {
+     ek.b = {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L64)

```diff
-     }, fZ.d = fZ.c
+     }, ek.e = ek.b
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L66)

```diff
-   12714: (ZZ, fZ) => {
+   12968: (kk, ek) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L75)

```diff
-     }, fZ.f = fZ.b
+     }, ek.c = ek.b
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L77)

```diff
-   12719: (ZZ, fZ) => {
+   12971: (kk, ek) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L82)

```diff
-     fZ.c = {
+     ek.d = {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L86)

```diff
-     }, fZ.g = fZ.c
+     }, ek.g = ek.d
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L88)

```diff
-   12727: (ZZ, fZ) => {
+   12976: (kk, ek) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L97)

```diff
-     }, fZ.g = fZ.e
+     }, ek.h = ek.e
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L99)

```diff
-   12732: (ZZ, fZ) => {
+   12981: (kk, ek) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L104)

```diff
-     fZ.b = {
+     ek.e = {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L108)

```diff
-     }, fZ.e = fZ.b
+     }, ek.f = ek.e
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L110)

```diff
-   12737: (ZZ, fZ) => {
+   12983: (kk, ek) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L115)

```diff
-     fZ.c = {
+     ek.e = {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L119)

```diff
-     }, fZ.d = fZ.c
+     }, ek.f = ek.e
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L121)

```diff
-   12746: (ZZ, fZ) => {
+   12990: (kk, ek) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L132-L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L143) · [Before (L132-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L132-L143)

```diff
-   12755: (ZZ, fZ) => {
-     var QZ = "x-twitter",
-       aZ = [],
-       sZ = "e61b",
-       GZ = "M357.2 48L427.8 48 273.6 224.2 455 464 313 464 201.7 318.6 74.5 464 3.8 464 168.7 275.5-5.2 48 140.4 48 240.9 180.9 357.2 48zM332.4 421.8l39.1 0-252.4-333.8-42 0 255.3 333.8z";
-     fZ.c = {
-       prefix: "fab",
-       iconName: QZ,
-       icon: [448, 512, aZ, sZ, GZ]
-     }, fZ.e = fZ.c
-   },
-   12758: (ZZ, fZ) => {
+   13002: (kk, ek) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L148)

```diff
-     fZ.e = {
+     ek.b = {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L152)

```diff
-     }, fZ.h = fZ.e
+     }, ek.e = ek.b
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L4)

```diff
-   12670: (ZZ, fZ, QZ) => {
+   12928: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L8-L9)

```diff
-     var aZ = QZ(12676),
-       sZ = QZ(12680);
+     var Xk = Ck(12936),
+       Sk = Ck(12939);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L11-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L11-L12)

```diff
-       "hat-santa": aZ.e,
-       "planet-ringed": sZ.g
+       "hat-santa": Xk.g,
+       "planet-ringed": Sk.f
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L15)

```diff
-   12676: (ZZ, fZ) => {
+   12936: (kk, ek) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L24-L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L35) · [Before (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L24-L35)

```diff
-     }, fZ.e = fZ.b
-   },
-   12680: (ZZ, fZ) => {
-     var QZ = "planet-ringed",
-       aZ = [129680],
-       sZ = "e020",
-       GZ = ["M24.6 519.4c-24.7-24.7 5.1-97.7 70.1-186.3 8.7 21.9 21.1 42 36.3 59.4-8.2 12-15.6 23.6-22.1 34.5-3.8 6.5-7.3 12.6-10.3 18.3 5.7-3 11.8-6.4 18.3-10.3 10.9-6.4 22.4-13.8 34.5-22 47.6-32.6 103-78.6 158.9-134.5S412.4 167.1 445 119.5c8.2-12 15.6-23.6 22-34.5 3.8-6.5 7.3-1 … [truncated]
-     fZ.c = {
-       prefix: "fad",
-       iconName: QZ,
-       icon: [576, 512, aZ, sZ, GZ]
-     }, fZ.g = fZ.c
+     }, ek.f = ek.b
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L4)

```diff
-   12640: (ZZ, fZ, QZ) => {
+   12892: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L8-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L8-L12) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L8-L12)

```diff
-     var aZ = QZ(12645),
-       sZ = QZ(12649),
-       GZ = QZ(12652),
-       pZ = QZ(12659),
-       yZ = QZ(12663);
+     var Xk = Ck(12900),
+       Sk = Ck(12904),
+       Tk = Ck(12912),
+       wk = Ck(12917),
+       ik = Ck(12926);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L14-L17` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L14-L17) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L14-L17)

```diff
-       copy: aZ.h,
-       flag: sZ.c,
-       heart: GZ.f,
-       "user-friends": pZ.e,
+       copy: Xk.f,
+       flag: Sk.g,
+       heart: Tk.h,
+       "user-friends": wk.g,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L21)

```diff
-   12645: (ZZ, fZ) => {
+   12900: (kk, ek) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L30` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L41) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L30)

```diff
-     }, fZ.h = fZ.e
+     }, ek.g = ek.e
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L32-L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L43) · [Before (L32-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L32-L43)

```diff
-   12649: (ZZ, fZ) => {
-     var QZ = "flag",
-       aZ = [127988, 61725],
-       sZ = "f024",
-       GZ = "M48 24C48 10.7 37.3 0 24 0S0 10.7 0 24L0 488c0 13.3 10.7 24 24 24s24-10.7 24-24l0-100 80.3-20.1c41.1-10.3 84.6-5.5 122.5 13.4 44.2 22.1 95.5 24.8 141.7 7.4l34.7-13c12.5-4.7 20.8-16.6 20.8-30l0-279.7c0-23-24.2-38-44.8-27.7l-9.6 4.8c-46.3 23.2-100.8 23.2-147.1 0-35.1-17 … [truncated]
-     fZ.b = {
-       prefix: "far",
-       iconName: QZ,
-       icon: [448, 512, aZ, sZ, GZ]
-     }, fZ.c = fZ.b
-   },
-   12652: (ZZ, fZ) => {
+   12912: (kk, ek) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L48)

```diff
-     fZ.d = {
+     ek.e = {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L52)

```diff
-     }, fZ.f = fZ.d
+     }, ek.h = ek.e
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L54-L56` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L54-L56) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L54-L56)

```diff
-   12659: (ZZ, fZ, QZ) => {
-     var aZ = QZ(12663);
-     fZ.d = {
+   12917: (kk, ek, Ck) => {
+     var Xk = Ck(12926);
+     ek.c = {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L60)

```diff
-     }, fZ.e = fZ.d, aZ.prefix, aZ.iconName, aZ.width, aZ.height, aZ.aliases, aZ.unicode, aZ.svgPathData, aZ.aliases
+     }, ek.g = ek.c, Xk.prefix, Xk.iconName, Xk.width, Xk.height, Xk.aliases, Xk.unicode, Xk.svgPathData, Xk.aliases
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L62)

```diff
-   12663: (ZZ, fZ) => {
+   12926: (kk, ek) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65)

#### 1. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L4)

```diff
-   11077: (ZZ, fZ, QZ) => {
+   11373: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L8-L74` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L8-L22) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L8-L74)

```diff
-     var aZ = QZ(11085),
-       sZ = QZ(11099),
-       GZ = QZ(11104),
-       pZ = QZ(11118),
-       yZ = QZ(11126),
-       rZ = QZ(11113),
-       NZ = QZ(11128),
-       gZ = QZ(11136),
-       IZ = QZ(11145),
-       CZ = QZ(11147),
-       KZ = QZ(11156),
-       vZ = QZ(11165),
-       uZ = QZ(11173),
-       qZ = QZ(11177),
-       zZ = QZ(11188),
-       hZ = QZ(11195),
- ... (51 more removed lines; see GitHub link above)
+     var Xk = Ck(11378),
+       Sk = Ck(11390),
+       Tk = Ck(11395),
+       wk = Ck(11407),
+       ik = Ck(11416),
+       Gk = Ck(11403),
+       Vk = Ck(11421),
+       Yk = Ck(11424),
+       dk = Ck(11430),
+       uk = Ck(11432),
+       Kk = Ck(11435),
+       Qk = Ck(11443),
+       Jk = Ck(11446),
+       Pk = Ck(11448),
+       xk = Ck(11459),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L76-L85` → after: `L24-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L24-L35) · [Before (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L76-L85)

```diff
-       of = QZ(11469),
-       nf = QZ(11472),
-       Jf = QZ(11474),
-       bf = QZ(11484),
-       Af = QZ(11488),
-       Wf = QZ(11494),
-       Sf = QZ(11503),
-       Lf = QZ(11510),
-       ef = QZ(11518),
-       Mf = QZ(11525),
+       Ak = Ck(11470),
+       yk = Ck(11455),
+       Uk = Ck(11475),
+       Rk = Ck(11478),
+       lk = Ck(11481),
+       pk = Ck(11490),
+       nk = Ck(11495),
+       fk = Ck(11502),
+       Zk = Ck(11506),
+       ak = Ck(11514),
+       qk = Ck(11517),
+       bk = Ck(11521),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L87-L97` → after: `L37-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L37-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L37-L48) · [Before (L87-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L87-L97)

```diff
-       df = QZ(11540),
-       Ef = QZ(11546),
-       tf = QZ(11553),
-       Hf = QZ(11555),
-       Pf = QZ(11560),
-       Uf = QZ(11568),
-       kf = QZ(11577),
-       Vf = QZ(11583),
-       Df = QZ(11587),
-       Yf = QZ(11593),
-       Of = QZ(11505),
+       Mk = Ck(11539),
+       jk = Ck(11543),
+       Lk = Ck(11548),
+       zk = Ck(11551),
+       hk = Ck(11559),
+       Dk = Ck(11565),
+       Ek = Ck(11574),
+       sk = Ck(11578),
+       Ik = Ck(11581),
+       tk = Ck(11586),
+       Wk = Ck(11590),
+       Hk = Ck(11598),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L99-L103` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L50-L54) · [Before (L99-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L99-L103)

```diff
-       Tf = QZ(11605),
-       Rf = QZ(11614),
-       mf = QZ(11621),
-       lf = QZ(11623),
-       xf = QZ(11630),
+       mk = Ck(11609),
+       Ok = Ck(11616),
+       gk = Ck(11624),
+       Nk = Ck(11631),
+       Bk = Ck(11637),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L105-L106` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L56-L57) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L105-L106)

```diff
-       jf = QZ(11637),
-       Bf = QZ(11653),
+       ke = Ck(1921),
+       ee = Ck(11651),
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L108` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L59-L60) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L108)

```diff
-       fQ = QZ(11664),
+       Xe = Ck(11659),
+       Se = Ck(11663),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L110-L116` → after: `L62-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L62-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L62-L69) · [Before (L110-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L110-L116)

```diff
-       aQ = QZ(11680),
-       sQ = QZ(11682),
-       GQ = QZ(11688),
-       pQ = QZ(11697),
-       yQ = QZ(11701),
-       rQ = QZ(11709),
-       NQ = QZ(11718),
+       Te = Ck(11671),
+       we = Ck(11679),
+       ie = Ck(11685),
+       Ge = Ck(11689),
+       Ve = Ck(11704),
+       Ye = Ck(11707),
+       de = Ck(11712),
+       ue = Ck(11720),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L118-L129` → after: `L71-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L71-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L71-L80) · [Before (L118-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L118-L129)

```diff
-       IQ = QZ(11412),
-       CQ = QZ(11731),
-       KQ = QZ(11740),
-       vQ = QZ(11743),
-       uQ = QZ(11752),
-       qQ = QZ(11759),
-       zQ = QZ(11768),
-       hQ = QZ(11776),
-       oQ = QZ(11778),
-       nQ = QZ(11675),
-       JQ = QZ(11781),
-       cQ = QZ(11789),
+       Qe = Ck(11732),
+       Je = Ck(11734),
+       Pe = Ck(11739),
+       xe = Ck(11745),
+       ce = Ck(11754),
+       Ae = Ck(11757),
+       ye = Ck(11764),
+       Ue = Ck(11772),
+       Re = Ck(11785),
+       le = Ck(11790),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L133-L139` → after: `L83-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L83-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L83-L88) · [Before (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L133-L139)

```diff
-       SQ = QZ(11805),
-       LQ = QZ(11808),
-       eQ = QZ(11811),
-       MQ = QZ(11813),
-       XQ = QZ(11818),
-       dQ = QZ(11827),
-       EQ = QZ(11840),
+       fe = Ck(11815),
+       Ze = Ck(11824),
+       ae = Ck(11830),
+       qe = Ck(11832),
+       be = Ck(11841),
+       re = Ck(11843),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L141-L149` → after: `L90-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L90-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L90-L97) · [Before (L141-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L141-L149)

```diff
-       iQ = QZ(11847),
-       HQ = QZ(11854),
-       PQ = QZ(11861),
-       UQ = QZ(11870),
-       kQ = QZ(11875),
-       VQ = QZ(11836),
-       DQ = QZ(11879),
-       YQ = QZ(11887),
-       OQ = QZ(11891),
+       je = Ck(11852),
+       Le = Ck(11868),
+       ze = Ck(11871),
+       he = Ck(11877),
+       De = Ck(11883),
+       Ee = Ck(11886),
+       se = Ck(11892),
+       Ie = Ck(11806),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L151-L177` → after: `L99-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L99-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L99-L129) · [Before (L151-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L151-L177)

```diff
-       TQ = QZ(11902),
-       RQ = QZ(11911),
-       mQ = QZ(11916),
-       lQ = QZ(11919),
-       xQ = QZ(11926),
-       wQ = QZ(11931),
-       jQ = QZ(11936),
-       BQ = QZ(11938),
-       Za = QZ(11943),
-       fa = QZ(11952),
-       Qa = QZ(11958),
-       aa = QZ(11965),
-       sa = QZ(11967),
-       Ga = QZ(11969),
-       pa = QZ(11974),
-       ya = QZ(11981),
- ... (11 more removed lines; see GitHub link above)
+       We = Ck(11907),
+       He = Ck(11912),
+       ve = Ck(11917),
+       me = Ck(11925),
+       Oe = Ck(11927),
+       ge = Ck(11935),
+       Ne = Ck(11930),
+       Be = Ck(11951),
+       Fe = Ck(11955),
+       kC = Ck(11957),
+       eC = Ck(11966),
+       CC = Ck(11980),
+       XC = Ck(11985),
+       SC = Ck(11989),
+       oC = Ck(11992),
+       TC = Ck(11996),
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L179-L180` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L131) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L179-L180)

```diff
-       na = QZ(12071),
-       Ja = QZ(12076),
+       RC = Ck(12077),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L182-L187` → after: `L133-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L133-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L133-L137) · [Before (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L182-L187)

```diff
-       ba = QZ(12088),
-       Aa = QZ(12094),
-       Wa = QZ(11649),
-       Sa = QZ(12098),
-       La = QZ(12105),
-       ea = QZ(12108),
+       pC = Ck(12082),
+       nC = Ck(12087),
+       fC = Ck(12095),
+       ZC = Ck(12103),
+       aC = Ck(12107),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L189-L190` → after: `L139-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L139-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L139-L145) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L189-L190)

```diff
-       Xa = QZ(11534),
-       da = QZ(11977),
+       bC = Ck(12132),
+       rC = Ck(12134),
+       MC = Ck(12137),
+       jC = Ck(12141),
+       LC = Ck(12148),
+       zC = Ck(12153),
+       hC = Ck(12157),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L192-L199` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L147) · [Before (L192-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L192-L199)

```diff
-       ta = QZ(12129),
-       ia = QZ(12134),
-       Ha = QZ(12136),
-       Pa = QZ(12145),
-       Ua = QZ(12147),
-       ka = QZ(12149),
-       Va = QZ(12154),
-       Da = QZ(11091),
+       EC = Ck(12161),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L201` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L149) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L201)

```diff
-       Oa = QZ(12170),
+       IC = Ck(12171),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L204-L207` → after: `L152-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L152-L158) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L204-L207)

```diff
-       Ra = QZ(12193),
-       ma = QZ(12199),
-       la = QZ(12203),
-       xa = QZ(12210),
+       HC = Ck(12190),
+       vC = Ck(12192),
+       mC = Ck(12196),
+       OC = Ck(12201),
+       gC = Ck(12206),
+       NC = Ck(12208),
+       BC = Ck(12214),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L209-L219` → after: `L160-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L160-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L160-L165) · [Before (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L209-L219)

```diff
-       ja = QZ(12221),
-       Ba = QZ(12227),
-       Zs = QZ(12233),
-       fs = QZ(12241),
-       Qs = QZ(12207),
-       as = QZ(12243),
-       ss = QZ(11478),
-       Gs = QZ(12249),
-       ps = QZ(12256),
-       ys = QZ(12260),
-       rs = QZ(12270),
+       kX = Ck(12226),
+       eX = Ck(12228),
+       CX = Ck(12234),
+       XX = Ck(12236),
+       SX = Ck(12244),
+       oX = Ck(12251),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L222-L238` → after: `L168-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L168-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L168-L182) · [Before (L222-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L222-L238)

```diff
-       Is = QZ(12282),
-       Cs = QZ(12290),
-       Ks = QZ(12297),
-       vs = QZ(12305),
-       us = QZ(12313),
-       qs = QZ(12315),
-       zs = QZ(12317),
-       hs = QZ(12323),
-       os = QZ(12332),
-       ns = QZ(12335),
-       cs = QZ(12338),
-       bs = QZ(12026),
-       As = QZ(12345),
-       Ws = QZ(12351),
-       Ss = QZ(12354),
-       Ls = QZ(12358),
- ... (1 more removed lines; see GitHub link above)
+       iX = Ck(12279),
+       GX = Ck(12283),
+       VX = Ck(12289),
+       YX = Ck(12293),
+       dX = Ck(12300),
+       uX = Ck(12314),
+       KX = Ck(12321),
+       QX = Ck(12327),
+       JX = Ck(12329),
+       PX = Ck(12337),
+       xX = Ck(12343),
+       cX = Ck(12350),
+       AX = Ck(12355),
+       yX = Ck(12362),
+       UX = Ck(12366),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L240-L245` → after: `L184-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L184-L195) · [Before (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L240-L245)

```diff
-       Xs = QZ(12374),
-       ds = QZ(12381),
-       Es = QZ(12385),
-       ts = QZ(12389),
-       Hs = QZ(12397),
-       Ps = QZ(12404),
+       lX = Ck(11944),
+       pX = Ck(12377),
+       nX = Ck(12379),
+       fX = Ck(12382),
+       ZX = Ck(12384),
+       aX = Ck(11839),
+       qX = Ck(12259),
+       bX = Ck(12390),
+       rX = Ck(12394),
+       MX = Ck(12396),
+       jX = Ck(12400),
+       LX = Ck(12402),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L247` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L197-L199) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L247)

```diff
-       ks = QZ(12414),
+       hX = Ck(12413),
+       DX = Ck(12415),
+       EX = Ck(11383),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L249-L254` → after: `L201-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L201-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L201-L212) · [Before (L249-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L249-L254)

```diff
-       Ds = QZ(12424),
-       Ys = QZ(12430),
-       Os = QZ(11557),
-       Fs = QZ(12434),
-       Ts = QZ(12438),
-       Rs = QZ(12444),
+       IX = Ck(12425),
+       tX = Ck(12432),
+       WX = Ck(12436),
+       HX = Ck(12440),
+       vX = Ck(12446),
+       mX = Ck(12448),
+       OX = Ck(12459),
+       gX = Ck(12465),
+       NX = Ck(12473),
+       BX = Ck(12480),
+       FX = Ck(12487),
+       kS = Ck(12490),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L256-L266` → after: `L214-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L214-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L214-L218) · [Before (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L256-L266)

```diff
-       ls = QZ(12458),
-       xs = QZ(12466),
-       ws = QZ(12469),
-       Bs = QZ(12471),
-       ZG = QZ(12477),
-       fG = QZ(12486),
-       QG = QZ(12492),
-       aG = QZ(12500),
-       sG = QZ(12507),
-       GG = QZ(12514),
-       pG = QZ(12520),
+       CS = Ck(12494),
+       XS = Ck(11777),
+       SS = Ck(12503),
+       oS = Ck(12509),
+       TS = Ck(12516),
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L268` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L220-L221) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L268)

```diff
-       rG = QZ(12531),
+       iS = Ck(12519),
+       GS = Ck(12528),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L272-L276` → after: `L226-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L226-L230) · [Before (L272-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L272-L276)

```diff
-       CG = QZ(12551),
-       KG = QZ(12553),
-       vG = QZ(12561),
-       uG = QZ(12564),
-       qG = QZ(12570),
+       KS = Ck(12550),
+       QS = Ck(12558),
+       JS = Ck(12565),
+       PS = Ck(12568),
+       xS = Ck(12572),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L278-L279` → after: `L232-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L232-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L232-L235) · [Before (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L278-L279)

```diff
-       hG = QZ(12583),
-       oG = QZ(12588),
+       AS = Ck(12581),
+       yS = Ck(12307),
+       US = Ck(12585),
+       RS = Ck(12589),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L281-L288` → after: `L237-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L237-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L237-L288) · [Before (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L281-L288)

```diff
-       JG = QZ(12598),
-       cG = QZ(12605),
-       bG = QZ(12607),
-       AG = QZ(12616),
-       WG = QZ(12623),
-       SG = QZ(12630),
-       LG = QZ(12633),
-       eG = QZ(12636);
+       pS = Ck(12603),
+       nS = Ck(12609),
+       fS = Ck(12615),
+       ZS = Ck(12619),
+       aS = Ck(12624),
+       qS = Ck(12629),
+       bS = Ck(12638),
+       rS = Ck(12643),
+       MS = Ck(12647),
+       jS = Ck(12655),
+       LS = Ck(12657),
+       zS = Ck(12660),
+       hS = Ck(12669),
+       DS = Ck(12673),
+       ES = Ck(11859),
+       sS = Ck(12679),
+ ... (36 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L290-L294` → after: `L290-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L290-L294) · [Before (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L290-L294)

```diff
-       add: aZ.g,
-       "alarm-clock": sZ.i,
-       "angle-double-up": GZ.h,
-       "angle-down": pZ.h,
-       "angle-up": yZ.g,
+       add: Xk.f,
+       "alarm-clock": Sk.e,
+       "angle-double-up": Tk.e,
+       "angle-down": wk.g,
+       "angle-up": ik.f,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L296)

```diff
-       archway: NZ.g,
+       archway: Vk.e,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L299-L301` → after: `L299-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L299-L301) · [Before (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L299-L301)

```diff
-       "arrow-right": CZ.f,
-       "arrow-up": KZ.g,
-       "arrow-up-from-line": vZ.f,
+       "arrow-right": uk.h,
+       "arrow-up": Kk.h,
+       "arrow-up-from-line": Qk.c,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L303-L304` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L303-L304) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L303-L304)

```diff
-       arrows: qZ.e,
-       "arrows-h": zZ.f,
+       arrows: Pk.h,
+       "arrows-h": xk.c,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L308-L309` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L308-L309) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L308-L309)

```diff
-       award: JZ.f,
-       backpack: cZ.c,
+       award: Uk.h,
+       backpack: Rk.f,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L312-L317` → after: `L312-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L312-L317) · [Before (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L312-L317)

```diff
-       bed: WZ.g,
-       bee: SZ.e,
-       bell: LZ.f,
-       bells: eZ.h,
-       "block-brick": MZ.d,
-       "block-question": XZ.g,
+       bed: nk.i,
+       bee: fk.f,
+       bell: Zk.g,
+       bells: ak.f,
+       "block-brick": qk.g,
+       "block-question": bk.e,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L319-L320` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L319-L320) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L319-L320)

```diff
-       bookmark: EZ.g,
-       boot: tZ.d,
+       bookmark: Mk.f,
+       boot: jk.i,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L322)

```diff
-       calendar: HZ.e,
+       calendar: zk.c,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L324-L328` → after: `L324-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L324-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L324-L328) · [Before (L324-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L324-L328)

```diff
-       "candy-cane": UZ.f,
-       "caret-down": kZ.c,
-       "caret-left": VZ.c,
-       "caret-right": DZ.i,
-       "caret-up": YZ.e,
+       "candy-cane": Dk.e,
+       "caret-down": Ek.g,
+       "caret-left": sk.f,
+       "caret-right": Ik.f,
+       "caret-up": tk.c,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L330-L335` → after: `L330-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L330-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L330-L335) · [Before (L330-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L330-L335)

```diff
-       check: FZ.h,
-       "chess-knight": TZ.h,
-       "chess-rook": RZ.f,
-       "child-reaching": mZ.d,
-       circle: lZ.f,
-       "circle-check": xZ.e,
+       check: Hk.e,
+       "chess-knight": vk.f,
+       "chess-rook": mk.d,
+       "child-reaching": Ok.c,
+       circle: gk.h,
+       "circle-check": Nk.c,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L338-L339` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L338-L339) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L338-L339)

```diff
-       "circle-question": BZ.h,
-       "circle-xmark": Zf.f,
+       "circle-question": ke.f,
+       "circle-xmark": ee.h,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L341-L348` → after: `L341-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L341-L348) · [Before (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L341-L348)

```diff
-       clover: Qf.f,
-       "cloud-bolt": af.d,
-       "cloud-fog": sf.h,
-       "cloud-rain": Gf.c,
-       "cloud-snow": pf.f,
-       code: yf.d,
-       cog: rf.f,
-       coins: Nf.d,
+       clover: Xe.i,
+       "cloud-bolt": Se.e,
+       "cloud-fog": oe.c,
+       "cloud-rain": Te.h,
+       "cloud-snow": we.h,
+       code: ie.c,
+       cog: Ge.g,
+       coins: Ve.h,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L354-L367` → after: `L354-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L354-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L354-L367) · [Before (L354-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L354-L367)

```diff
-       cookie: uf.f,
-       copy: qf.f,
-       crosshairs: zf.f,
-       crown: hf.e,
-       cube: of.c,
-       cubes: nf.c,
-       cut: Jf.g,
-       deer: bf.d,
-       desktop: Af.h,
-       dice: Wf.g,
-       dizzy: Sf.e,
-       "door-closed": Lf.e,
-       "door-open": ef.g,
-       download: Mf.f,
+       cookie: Je.h,
+       copy: Pe.e,
+       crosshairs: xe.g,
+       crown: ce.g,
+       cube: Ae.f,
+       cubes: ye.d,
+       cut: Ue.h,
+       deer: Re.f,
+       desktop: le.f,
+       dice: pe.c,
+       dizzy: ne.f,
+       "door-closed": fe.f,
+       "door-open": Ze.i,
+       download: ae.h,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L371-L376` → after: `L371-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L371-L376) · [Before (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L371-L376)

```diff
-       exclamation: tf.f,
-       "exclamation-triangle": Hf.f,
-       expand: Pf.f,
-       "external-link": Uf.e,
-       eye: kf.f,
-       "eye-slash": Df.e,
+       exclamation: Me.d,
+       "exclamation-triangle": je.h,
+       expand: Le.e,
+       "external-link": ze.d,
+       eye: he.h,
+       "eye-slash": Ee.c,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L378)

```diff
-       "face-diagonal-mouth": Yf.c,
+       "face-diagonal-mouth": se.g,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L380) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L380)

```diff
-       "face-raised-eyebrow": Ff.f,
+       "face-raised-eyebrow": te.g,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L382-L383` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L382-L383) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L382-L383)

```diff
-       "face-worried": Rf.i,
-       "feather-alt": mf.f,
+       "face-worried": He.h,
+       "feather-alt": ve.g,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L385)

```diff
-       "file-alt": xf.i,
+       "file-alt": Oe.e,
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L388)

```diff
-       "file-text": Bf.e,
+       "file-text": Be.f,
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L390-L397` → after: `L390-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L390-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L390-L397) · [Before (L390-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L390-L397)

```diff
-       fire: fQ.i,
-       "fist-raised": QQ.h,
-       flag: aQ.e,
-       folder: sQ.e,
-       "folder-image": GQ.e,
-       "folder-open": pQ.d,
-       gamepad: yQ.f,
-       "gamepad-modern": rQ.d,
+       fire: kC.g,
+       "fist-raised": eC.e,
+       flag: CC.f,
+       folder: XC.c,
+       "folder-image": SC.f,
+       "folder-open": oC.g,
+       gamepad: TC.g,
+       "gamepad-modern": wC.g,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L399)

```diff
-       gavel: gQ.g,
+       gavel: GC.h,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L401-L408` → after: `L401-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L401-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L401-L408) · [Before (L401-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L401-L408)

```diff
-       gem: CQ.h,
-       gift: KQ.h,
-       "gingerbread-man": vQ.f,
-       globe: uQ.i,
-       "grip-dots-vertical": qQ.g,
-       "grid-2": zQ.f,
-       hammer: hQ.f,
-       "hand-back-point-up": oQ.i,
+       gem: YC.d,
+       gift: dC.f,
+       "gingerbread-man": uC.e,
+       globe: KC.d,
+       "grip-dots-vertical": QC.h,
+       "grid-2": JC.e,
+       hammer: PC.i,
+       "hand-back-point-up": xC.f,
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L410)

```diff
-       "hand-holding-medical": JQ.f,
+       "hand-holding-medical": AC.e,
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L412-L414` → after: `L412-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L412-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L412-L414) · [Before (L412-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L412-L414)

```diff
-       "hand-wave": bQ.h,
-       "hands-clapping": AQ.e,
-       "hat-santa": WQ.h,
+       "hand-wave": UC.f,
+       "hands-clapping": RC.i,
+       "hat-santa": lC.e,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L416-L419` → after: `L416-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L416-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L416-L419) · [Before (L416-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L416-L419)

```diff
-       "hat-witch": LQ.f,
-       "hat-wizard": eQ.h,
-       heart: MQ.g,
-       "heart-crack": XQ.d,
+       "hat-witch": nC.d,
+       "hat-wizard": fC.e,
+       heart: ZC.i,
+       "heart-crack": aC.h,
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L421-L422` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L421-L422) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L421-L422)

```diff
-       history: EQ.c,
-       "horse-saddle": tQ.g,
+       history: bC.f,
+       "horse-saddle": rC.e,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L424-L426` → after: `L424-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L424-L426) · [Before (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L424-L426)

```diff
-       "hourglass-clock": HQ.g,
-       "hourglass-empty": PQ.c,
-       house: eG.e,
+       "hourglass-clock": jC.f,
+       "hourglass-empty": LC.d,
+       house: no.g,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L428` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L428) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L428)

```diff
-       icicles: kQ.e,
+       icicles: hC.f,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L430-L431` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L430-L431) · [Before (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L430-L431)

```diff
-       image: DQ.e,
-       "image-slash": YQ.c,
+       image: EC.f,
+       "image-slash": sC.d,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L433-L438` → after: `L433-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L433-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L433-L438) · [Before (L433-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L433-L438)

```diff
-       joystick: FQ.e,
-       "lamp-street": TQ.i,
-       "layer-group": RQ.f,
-       "left-from-bracket": mQ.d,
-       lightbulb: lQ.e,
-       link: xQ.f,
+       joystick: tC.h,
+       "lamp-street": WC.h,
+       "layer-group": HC.i,
+       "left-from-bracket": vC.f,
+       lightbulb: mC.f,
+       link: OC.c,
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L440)

```diff
-       "list-squares": jQ.f,
+       "list-squares": NC.g,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L443)

```diff
-       lock: fa.g,
+       lock: kX.c,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L446-L447` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L446-L447) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L446-L447)

```diff
-       "magnifying-glass-plus": sa.g,
-       "hand-holding-box": Ga.g,
+       "magnifying-glass-plus": XX.d,
+       "hand-holding-box": SX.h,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L450-L453` → after: `L450-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L450-L453) · [Before (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L450-L453)

```diff
-       "map-marker-times": ra.d,
-       "map-marker-xmark": Na.f,
-       "masks-theater": ga.e,
-       "message-lines": Ia.g,
+       "map-marker-times": wX.f,
+       "map-marker-xmark": iX.e,
+       "masks-theater": GX.f,
+       "message-lines": VX.f,
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L455-L463` → after: `L455-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L455-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L455-L463) · [Before (L455-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L455-L463)

```diff
-       "minus-square": Ka.f,
-       mitten: va.f,
-       "mobile-screen-button": ua.f,
-       moon: qa.g,
-       mouse: za.f,
-       "mug-hot": ha.g,
-       music: oa.i,
-       "music-slash": na.h,
-       navicon: Ja.f,
+       "minus-square": dX.c,
+       mitten: uX.g,
+       "mobile-screen-button": KX.i,
+       moon: QX.e,
+       mouse: JX.e,
+       "mug-hot": PX.e,
+       music: xX.e,
+       "music-slash": cX.e,
+       navicon: AX.e,
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L465-L466` → after: `L465-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L465-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L465-L466) · [Before (L465-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L465-L466)

```diff
-       pants: ba.d,
-       "party-horn": Aa.d,
+       pants: UX.f,
+       "party-horn": RX.g,
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L468-L471` → after: `L468-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L468-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L468-L471) · [Before (L468-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L468-L471)

```diff
-       pause: Sa.h,
-       paw: La.h,
-       pen: ea.c,
-       "pen-field": Ma.c,
+       pause: pX.c,
+       paw: nX.e,
+       pen: fX.h,
+       "pen-field": ZX.f,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L474-L475` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L474-L475) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L474-L475)

```diff
-       "person-arrow-down-to-line": Ea.d,
-       "person-arrow-up-from-line": ta.c,
+       "person-arrow-down-to-line": bX.e,
+       "person-arrow-up-from-line": rX.f,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L477-L481` → after: `L477-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L477-L481) · [Before (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L477-L481)

```diff
-       "person-military-pointing": Ha.f,
-       "person-skiing": Pa.d,
-       "person-running": Ua.d,
-       "person-walking": ka.g,
-       play: Va.d,
+       "person-military-pointing": jX.h,
+       "person-skiing": LX.e,
+       "person-running": zX.f,
+       "person-walking": hX.e,
+       play: DX.f,
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L483-L490` → after: `L483-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L483-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L483-L490) · [Before (L483-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L483-L490)

```diff
-       "plus-circle": Ya.i,
-       "power-off": Oa.e,
-       qrcode: Fa.g,
-       rainbow: Ta.g,
-       "ranking-star": Ra.d,
-       recycle: ma.g,
-       "redo-alt": la.e,
-       refresh: xa.f,
+       "plus-circle": sX.f,
+       "power-off": IX.h,
+       qrcode: tX.f,
+       rainbow: WX.e,
+       "ranking-star": HX.c,
+       recycle: vX.e,
+       "redo-alt": mX.f,
+       refresh: OX.g,
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L493-L494` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L493-L494) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L493-L494)

```diff
-       "rocket-launch": Ba.c,
-       "rotate-forward": Zs.i,
+       "rocket-launch": BX.i,
+       "rotate-forward": FX.f,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L497)

```diff
-       scarf: as.e,
+       scarf: CS.g,
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L499)

```diff
-       search: Gs.e,
+       search: SS.d,
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L502)

```diff
-       "shield-blank": rs.h,
+       "shield-blank": wS.f,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L504-L507` → after: `L504-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L504-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L504-L507) · [Before (L504-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L504-L507)

```diff
-       shirt: gs.i,
-       shoe: Is.e,
-       "shopping-cart": Cs.g,
-       "sign-out-alt": Ks.i,
+       shirt: GS.f,
+       shoe: VS.f,
+       "shopping-cart": YS.d,
+       "sign-out-alt": dS.c,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L509-L510` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L509-L510) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L509-L510)

```diff
-       smile: us.i,
-       snooze: qs.e,
+       smile: KS.f,
+       snooze: QS.h,
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L512-L514` → after: `L512-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L512-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L512-L514) · [Before (L512-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L512-L514)

```diff
-       snowman: hs.f,
-       sparkle: os.i,
-       "square-dashed": cs.f,
+       snowman: PS.g,
+       sparkle: xS.f,
+       "square-dashed": AS.e,
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L516-L519` → after: `L516-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L516-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L516-L519) · [Before (L516-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L516-L519)

```diff
-       star: As.g,
-       "star-christmas": ns.g,
-       stopwatch: Ws.d,
-       store: Ss.f,
+       star: US.c,
+       "star-christmas": cS.c,
+       stopwatch: RS.f,
+       store: lS.e,
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L521-L531` → after: `L521-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L521-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L521-L531) · [Before (L521-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L521-L531)

```diff
-       "sun-bright": es.e,
-       sword: Ms.e,
-       swords: Xs.f,
-       sync: ds.f,
-       "t-shirt": LG.e,
-       "tachometer-alt": Es.e,
-       "tachometer-alt-fast": ts.d,
-       "teddy-bear": Hs.g,
-       terminal: Ps.d,
-       "thumbs-up": Us.d,
-       "ticket-perforated": ks.h,
+       "sun-bright": nS.f,
+       sword: fS.f,
+       swords: ZS.g,
+       sync: aS.h,
+       "t-shirt": po.b,
+       "tachometer-alt": qS.c,
+       "tachometer-alt-fast": bS.g,
+       "teddy-bear": rS.d,
+       terminal: MS.f,
+       "thumbs-up": jS.i,
+       "ticket-perforated": LS.e,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L534) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L534)

```diff
-       "tree-christmas": Ys.h,
+       "tree-christmas": DS.d,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L536-L545` → after: `L536-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L536-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L536-L545) · [Before (L536-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L536-L545)

```diff
-       trophy: Fs.f,
-       truck: Ts.e,
-       tshirt: LG.h,
-       "up-from-bracket": Rs.d,
-       upload: ms.e,
-       user: ls.g,
-       "user-astronaut": xs.f,
-       "user-check": ws.g,
-       "user-clock": Bs.g,
-       "user-friends": ZG.g,
+       trophy: sS.e,
+       truck: IS.g,
+       tshirt: po.f,
+       "up-from-bracket": tS.f,
+       upload: WS.d,
+       user: HS.e,
+       "user-astronaut": vS.i,
+       "user-check": mS.f,
+       "user-clock": OS.e,
+       "user-friends": gS.h,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L549-L551` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L549-L551) · [Before (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L549-L551)

```diff
-       "user-minus": sG.d,
-       "user-plus": GG.f,
-       "user-secret": pG.g,
+       "user-minus": ko.f,
+       "user-plus": eo.d,
+       "user-secret": Co.e,
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L553-L555` → after: `L553-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L553-L555) · [Before (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L553-L555)

```diff
-       "user-unlock": rG.e,
-       "users-crown": NG.i,
-       "users-gear": gG.d,
+       "user-unlock": So.i,
+       "users-crown": oo.e,
+       "users-gear": To.f,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L557)

```diff
-       "video-camera": CG.e,
+       "video-camera": io.f,
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L559)

```diff
-       "volume-down": vG.f,
+       "volume-down": Vo.h,
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L561)

```diff
-       "volume-medium": qG.h,
+       "volume-medium": uo.f,
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L566-L569` → after: `L566-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L566-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L566-L569) · [Before (L566-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L566-L569)

```diff
-       "wifi-3": JG.g,
-       "wifi-strong": cG.f,
-       wrench: bG.g,
-       x: AG.f,
+       "wifi-3": xo.d,
+       "wifi-strong": co.h,
+       wrench: Ao.f,
+       x: yo.e,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L571)

```diff
-       zap: SG.f
+       zap: Ro.i
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (1781 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1-L2)

```diff
- export const id = 52;
- export const ids = [52];
+ export const id = 53;
+ export const ids = [53];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L4)

```diff
-   56003: (ZZ, fZ, QZ) => {
+   56252: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L6-L1778` → after: `L6-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L6-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L6-L1778) · [Before (L6-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L6-L1778)

```diff
-       "./67.png": 56012,
-       "./67_projectile_base.png": 56018,
-       "./67_projectile_boosted.png": 56024,
-       "./AK-47.png": 56033,
-       "./AWP.png": 56038,
-       "./Block-19.png": 56047,
-       "./DMR.png": 56051,
-       "./Deagle.png": 56057,
-       "./Double-barreled.png": 56059,
-       "./FMR.png": 56068,
-       "./GPMG.png": 56073,
-       "./M16.png": 56076,
-       "./M1911.png": 56082,
-       "./MP40.png": 56089,
-       "./Mini Izu.png": 56096,
-       "./Minigun.png": 56105,
- ... (1757 more removed lines; see GitHub link above)
+       "./67.png": 56255,
+       "./67_projectile_base.png": 56260,
+       "./67_projectile_boosted.png": 56264,
+       "./AK-47.png": 56273,
+       "./AWP.png": 56280,
+       "./Block-19.png": 56282,
+       "./DMR.png": 56290,
+       "./Deagle.png": 56297,
+       "./Double-barreled.png": 56304,
+       "./FMR.png": 56313,
+       "./GPMG.png": 56319,
+       "./M16.png": 56322,
+       "./M1911.png": 56329,
+       "./MP40.png": 56331,
+       "./Mini Izu.png": 56339,
+       "./Minigun.png": 56343,
+ ... (1757 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1795` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1795) · [Before (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1795)

```diff
-     }, sZ.resolve = GZ, ZZ.exports = sZ, sZ.id = 56003
+     }, Sk.resolve = Tk, kk.exports = Sk, Sk.id = 56252
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1797` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1797) · [Before (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1797)

```diff
-   55994: (ZZ, fZ, QZ) => {
+   56246: (kk, ek, Ck) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1817)

```diff
-       return null !== (fZ = rZ.get(ZZ)) && void 0 !== fZ ? fZ : ""
+       return null !== (ek = Gk.get(kk)) && void 0 !== ek ? ek : ""
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1822` → after: `L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1822) · [Before (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1822)

```diff
-       return null === fZ ? null : "" === fZ ? QZ(54589) : QZ(56003)(`./${fZ}.png`)
+       return null === ek ? null : "" === ek ? Ck(54806) : Ck(56252)(`./${ek}.png`)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1825-L1826` → after: `L1825-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1825-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1825-L1826) · [Before (L1825-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1825-L1826)

```diff
-   56012: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/67.62839e273a0fc3a86f63.png"
+   56255: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAADuklEQVR4nOydv4rUUBSHszKIrs2CYiPoFosigowIWljZ+Qi+glhp4UNY2FlY+gZi5QtYKIgiWKxMoYiNKGzjKjY6WSY4zCS5uXNyN/fM7/tgd7I7SWYm891z/5zcZFQEuPLoxd/CMW/v39oojFiPQR/vIRWjAqRBAHEQQBwEEAcBxEEAcRBAnA3v/XwrZR/9 … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1828-L1829` → after: `L1828-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1828-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1828-L1829) · [Before (L1828-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1828-L1829)

```diff
-   56018: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/67_projectile_base.201c2d8b5b2d32289d80.png"
+   56260: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAJZJREFUCJljtD70jAEbYPnz5uO3+9eZONi5lLW+3b3GwMDw78dPLkVNli/3LwiY2kNU8egaQhgfTh9kYWJg//PmIxMXB9yQf99+MDGws/xj+Pnl/gUGBga4vk9XTwiY2rP8/fSVX9+aiYvjy+XzEGt4FA3+vPnIIuzs9eH0QbiOPz8+ … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1831-L1832` → after: `L1831-L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1831-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1831-L1832) · [Before (L1831-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1831-L1832)

```diff
-   56024: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/67_projectile_boosted.7d8fc377ab3a4a287960.png"
+   56264: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAJtJREFUCJltjTEOgjAYhV9riUJ1IxEHF2HFUU7gcbyGR/IOOOJKXcGkcVChNsVfBwyD8U1v+L732P64xL+ISjt97oIJnyfepXQA2ieFKyEaRWnm99R0Pe5LmVthGFXazYLRMHJvX4aR8N+8UdSAkuyL1yeXZj6/3joZ8yj1VGEfLanC … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1834-L1835` → after: `L1834-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1834-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1834-L1835) · [Before (L1834-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1834-L1835)

```diff
-   56033: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/AK-47.27c9881e31ad3fd0f09d.png"
+   56273: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAMCAYAAAB4MH11AAAAAXNSR0IArs4c6QAAAQBJREFUOI21kzFqwzAUhj+FZA8NRFMP0DHQQ5RMNtm9FEzXHqCTD5A1BLJ4D/YUMuYAgYw9g1wcvHdQFlm15Lg4pfkXCenxf/9DT3BniZ51+q+efQA6fnvvvHz+/gTgOHoCYL1aOt7XAE7aIIzsfionTuHj1wE5lgDszlOnzoDE0Dde … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1837-L1838` → after: `L1837-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1837-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1837-L1838) · [Before (L1837-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1837-L1838)

```diff
-   56038: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/AWP.65002f3eed059eb5130c.png"
+   56280: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAKCAYAAABfYsXlAAAAAXNSR0IArs4c6QAAAKFJREFUKJFjYKAhYCQg/58MPUQp/G9v583AwMDAICgsDBfcsH4RSRbADWNAdSmM/9/ezvt/QGDcf2QxAhjF5f+V/YUYJLjZGY4ue87AwMDAYB0lidclLE+M4GxknzEwIHyHYTixAOYIHICRgYGBgQVZ5MXXnygqZN5bMhw8tJXB3s6b … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1840-L1841` → after: `L1840-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1840-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1840-L1841) · [Before (L1840-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1840-L1841)

```diff
-   56047: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/Block-19.fcde956ee0399391254f.png"
+   56282: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAKCAYAAAC0VX7mAAAAAXNSR0IArs4c6QAAAHNJREFUKJFjYKAz+E+qBiZ8hnm4+8AMxYaxAhZ8tnFx8zJ4uPswcHHzMnz7+pmBi5uXgYGBgWHduuU49eA10FielYGBQQjKE4KLr8OjB6+B3FycDF+/fWeo7l+ELsVIloHEGoIM8EUKAwPUldQEeGOULgAAxBMW/YtULjIAAAAASUVO … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1843-L1844` → after: `L1843-L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1843-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1843-L1844) · [Before (L1843-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1843-L1844)

```diff
-   56051: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/DMR.bfbde1e9ec566324b991.png"
+   56290: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAKCAYAAAC0VX7mAAAAAXNSR0IArs4c6QAAALBJREFUKJFjYKAyYCQg/59UPfgk/xcX1zO8ePmKgYGBgUFCXIyBgYGBobe3Ea8+FgKuwWkZLgfCbPpfXFzP8OXLVwYeHm6GL1++Msyc2cPg4e7LYK2lgVXnjddfsLqcBatqBgYUwz59/4kh//b1E4YdOzejuI4BzcsMX75+Zfjy9Suc … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1846-L1847` → after: `L1846-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1846-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1846-L1847) · [Before (L1846-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1846-L1847)

```diff
-   56057: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/Deagle.60693f793892e8d23eac.png"
+   56297: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAKCAYAAAC0VX7mAAAAAXNSR0IArs4c6QAAAHNJREFUKJFjYKAj+A/FxIozMDAwMDDhM9HYxAzZgP8MDAz/z166hdcVjPhcCNN8884DFImoIDecelnwWgcF6ioKcDa64aSA/8vW7fpvbGL2H93b+DQR5UIowBc8cIA3UhgYGBiKq1pIsJOwrcjeI8qFVAcArGYhM8IKFIkAAAAASUVO … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1849-L1850` → after: `L1849-L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1849-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1849-L1850) · [Before (L1849-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1849-L1850)

```diff
-   56059: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/Double-barreled.332ea55ee72062150d29.png"
+   56304: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAJCAYAAAA2NNx1AAAAAXNSR0IArs4c6QAAAJhJREFUKJFjYKARYMQh/h8q959cM7EZ/N/ezpvh4KGtDAGBcXBBMXFhokydNaOfgYGBgZEF3dBZyR4MDAx/GRgYvFEkVD8ew2oQP5cgnJ02dwdWF//vjjRHUbj0NjPDwUNbGWA+IAIwojP+d0eaw2VLl5+EswMC4xg2rF+E7giCAD0o … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1852-L1853` → after: `L1852-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1852-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1852-L1853) · [Before (L1852-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1852-L1853)

```diff
-   56068: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/FMR.bce4346f08189d4ad111.png"
+   56313: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAKCAYAAAC0VX7mAAAAAXNSR0IArs4c6QAAALFJREFUKJFjYKAyYCQg/59UvSz4NAeFxWI1ad2qxThtgRn4PymjkIGBgYHhxdNHDAwMDAzbNq9l+Pj+DcPe3dtRNDi7euJyACOys/9HxaczfHj3BqfNyODnj29wNr+gCLKrGeFe5uDkQlHIwMDAwM7BhdUwdFdjdSEDAwODsYkZAwMD … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1855-L1856` → after: `L1855-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1855-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1855-L1856) · [Before (L1855-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1855-L1856)

```diff
-   56073: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/GPMG.b8a1a52019ec26729056.png"
+   56319: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAKCAYAAAC0VX7mAAAAAXNSR0IArs4c6QAAAOxJREFUKJFjYKAj+A/FJKljwiIBl/T2C0YXx4aR1TGwwAyLT0pn0P7wkYGBgYGhbN2K/wwMDAx8/PwMkbFJJHmLEWagt18wg/F/RgYeVha45HluLoZPHyGWvBb5DBdnv/uP4fDBPQy29i4Mhw/uQTEP7mUREREGBgYGhi+//zB8+f2H … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1858-L1859` → after: `L1858-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1858-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1858-L1859) · [Before (L1858-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1858-L1859)

```diff
-   56076: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/M16.24940f6ab1842ad4d034.png"
+   56322: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAMCAYAAAB4MH11AAAAAXNSR0IArs4c6QAAAJNJREFUOI3FU7sKgDAMPMFF/BzB0Xb3e93VUfBzxDEuVmr6SBTEg0KT5u4SSIGPUShq6CVPVUim64PkNA+cSxpTih3T9dk4leMTUNtYVHUtNQEA2LcNALL1bsoyJ6A1WtYx9lwAwM3AF3aktrFX7N9jYjEEE/hkJ8jvkmiqiFiOeMe+ … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1861-L1862` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1861-L1862) · [Before (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1861-L1862)

```diff
-   56082: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/M1911.c41cb2ee638283dd565b.png"
+   56329: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAKCAYAAAC0VX7mAAAAAXNSR0IArs4c6QAAAItJREFUKJFjYKAyYCQg/59U/fgM/G9v5w3nqGupYSiYNaMfwwwWYgxjYGBguHntFh678YP/FiYO/y1MHP7bKWr8h/EZIN5HxxgAl5f/2ylqMDAwMDD8EpZgOHHmAD61BA38bygpycDLwc/AwMDAcOj+DaINY2DAHYYMn398ZDj//DlJ … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1864-L1865` → after: `L1864-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1864-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1864-L1865) · [Before (L1864-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1864-L1865)

```diff
-   56089: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/MP40.725f6455c4675b73c26d.png"
+   56331: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAALCAYAAACUPhZAAAAAAXNSR0IArs4c6QAAAMhJREFUKJFjYKAhYCRCzX9yzUU2/D8Wy/6nZRSSbPKsGf0MDAwMjDDD/qdlFMIE4SAto5Dhy6VVGJqV2AQZGBgYGK4IGjEwMDAwbFi/CKvLWWC8Vy/fMqC7ctaMfoaAwDi4AQGBcVCDnkJVXIHLM+AJ4v8BgXH/GSBBg4wZGBgY/tvb … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1867-L1868` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1867-L1868) · [Before (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1867-L1868)

```diff
-   56096: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/Mini Izu.c4e3cf1c83bce9e7a9ad.png"
+   56339: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAKCAYAAAC0VX7mAAAAAXNSR0IArs4c6QAAAHpJREFUKJFjYKAT+A/FxIrDARMuCWtbB2QD4AZhEUcBjDhcweDs6okiKCAkAme/ePaYgYODk2Hv7u0YZrBgc11weCyc/eHdGzgNM/To4QO4HIPdQBhYu3IxzIswQ/D5DL+BMJdxcHASZRA+AxnXrlyMNyYpBQSTCk0BAMWsKWic0FE2 … [truncated]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1870-L1871` → after: `L1870-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1870-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1870-L1871) · [Before (L1870-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1870-L1871)

```diff
-   56105: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/Minigun.41f9b10fa7e75d845aec.png"
+   56343: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAMCAYAAAB8xa1IAAAAAXNSR0IArs4c6QAAASNJREFUOI1jYBhE4D8UUwSYCBj+PyAwjiEmLhMmRjZgwWaJvZ03isCXz1+RHcBIjkXImuAutjR1ZlBQUWLg5edhkJISQ9HQUFeJro8ki/4HBMYxMDAwMPDwcjMwMDAw/P39h4GXnweuENlCqGUk2QG3yN7Om0FQWBhu2d/ff+AqkS1k … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1873-L1874` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1873-L1874) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1873-L1874)

```diff
-   56107: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/SKAR.005f47e9d4ecd4815dbd.png"
+   56350: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAKCAYAAAC0VX7mAAAAAXNSR0IArs4c6QAAANJJREFUKJG9kD0KwkAQhb8NtmISAporeAOLVCJqHSSVF1BvIFbiFazstBHxFJ7AxsLKLhHEKDlAbNwlWVywyoPZffszb94MVIj8G6a3n7C0ZBXd3lAXVhFGY6NoTZIwGrNfDgDI7m/qzQbRwgNQ9xL96c7kVCjB1/OhxOS+mXUAuJ5v … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1876-L1877` → after: `L1876-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1876-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1876-L1877) · [Before (L1876-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1876-L1877)

```diff
-   56109: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/Striker-12.0eb1fde4042128062403.png"
+   56358: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAKCAYAAAC0VX7mAAAAAXNSR0IArs4c6QAAAMFJREFUKJG9jyEOwkAQRV/JHqBQEiwaR1JVVYHiBNSisEgSVA2iCdgqLGhOwAEIJ1nKyrrFdJvd0iY18JNNNv/PvJmBP0tXr3c+aAS6WZRmeVeuGzkAngGmWc7tea0nPS53wiT+WkmUsIxWAKhC4o/GqEJyPOwBPGEKVSGdxjCJEaUL … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1879-L1880` → after: `L1879-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1879-L1880) · [Before (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1879-L1880)

```diff
-   56112: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/TAR-21.0632ac49a8c6f03795e0.png"
+   56367: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAALCAYAAABhwJ3wAAAAAXNSR0IArs4c6QAAAKFJREFUOI1jYBjE4D85ahhJNIAcwIhs0X97O28GBgYGBkFhYQyVYuKYYoTAzWu3GBgYGBgOHtrKwMDAwMiCruD927cofEFhYYZXL9+iK8MKNqxfhE2YkYGBgYEJlyaoSxjev32LgtENhhkOpRmxYAacFsG8C7MMWRzd1QGBcbjcigJw … [truncated]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1882-L1883` → after: `L1882-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1882-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1882-L1883) · [Before (L1882-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1882-L1883)

```diff
-   56117: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/VSR.e8cbb051f9152883d2f4.png"
+   56375: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAKCAYAAAC0VX7mAAAAAXNSR0IArs4c6QAAAKlJREFUKJFjYKAyYMQh/p8MPfgNLKpsYfjw/i2DgKAwikRfew1eQ/HZ9p+BgYEhKaOQgYGBgWHejH58+v7DxBiRNaODosoWrDZBXYmiDuZyFmRB669n4YrefvnNcOL9WwYGBgYGAUFhFO/DXI0P/E/KKPzPwMDwf1aSD5yGsRkYGP57 … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1885-L1886` → after: `L1885-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1885-L1886) · [Before (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1885-L1886)

```diff
-   56120: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/abyss_carp.b93187dd5d21e3640f7e.png"
+   56380: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAJVJREFUGJVjYCAR/IdiZD4KYIIxdh2/Ddewet0+DM1whYaa0gwMDAwMrz98Y+CXlGV4/eEbsmYGRphVUEG4pvPXnzIYakoziApwMTAwMDCimPjx+WOGj88fM5y//pQhI8aD4fz1pwzOrp4MGCa6WaoyQN3HwMDAwHDz5nWGmspsFBMZ … [truncated]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1888-L1889` → after: `L1888-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1888-L1889) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1888-L1889)

```diff
-   56124: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/acorn.bbb456e3efe32d4adde8.png"
+   56388: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFTGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1891-L1892` → after: `L1891-L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1891-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1891-L1892) · [Before (L1891-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1891-L1892)

```diff
-   56133: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/acorn_jelly.a2ca9a5203b330f01a84.png"
+   56396: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFTGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1894-L1895` → after: `L1894-L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1894-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1894-L1895) · [Before (L1894-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1894-L1895)

```diff
-   56140: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/active_radar.0a1766a59f22f388d74b.png"
+   56405: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH9JREFUGJVjYCASMELp/zj4cHVMMNaydbtQFFTMU2GomKcCV8mErA2mOCmjkOHzM04UI+EK79y9B1esoKzO8P2JC0NH0h0MNzIwMDD8h5rIwMDAwBAV5IYiD3e8s6snAwMDA0NyZiFWxXCr5ZU14JLIzoB5EMVqJFswgoeBWAAANWIn … [truncated]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1897-L1898` → after: `L1897-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1897-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1897-L1898) · [Before (L1897-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1897-L1898)

```diff
-   56144: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/advanced_coupler.981ccdef5f708c7c93e0.png"
+   56411: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAg0lEQVR4nGNgoDZgRGL/xyPHAOP8P3nlEcN/DVkwR+cvAwMPO1wdmMEE4129foth6t/vDDrM/xiu3n7MANL45SfYEjABVwgDmb9+gmlzHTmYqWCCBVnRmX3HIaZ/+c+QXzOBQV9fhyEp1AVkIiNc4cWLVxgYrHXh7IktBShuJNrXRAMAPzwqLron3acAAAAA … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1900-L1901` → after: `L1900-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1900-L1901) · [Before (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1900-L1901)

```diff
-   56146: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/aether_minnow.caaea0fe967c6db076fe.png"
+   56415: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAHRJREFUGJVjYKA2YMQh/h9dHRM2Ra8/fGNQUlZmeP3hG4OzqydWU/7vOn77/+sP3+AYZjoLTNGu47cZPj5/zGCoKc3AwMDAcP76UwY3S1W48zCsPrDvBIOoABeKImSFjG6Wqgz8krIM/JKyhDyKcCc+BQQBAI5NKrEPLVOZAAAAAElF … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1903-L1904` → after: `L1903-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1903-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1903-L1904) · [Before (L1903-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1903-L1904)

```diff
-   56148: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/allium.f1d3e796bfcb373fe1b5.png"
+   56421: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNYkH2dARfeUfEWjPGpYaCVAf9BeEfFWzCG8WljwA6oM9HwfxwYQy0DxQYswOMFLJi0MFhAjAHOVQ748H8oxqmGgXIDOjXx4f9QjFMNw6gBDBQbAACWIqmUB7WEVAAAAABJRU5ErkJggg=="
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1906-L1907` → after: `L1906-L1907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1906-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1906-L1907) · [Before (L1906-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1906-L1907)

```diff
-   56157: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/alpha_moon_strongfish.e83593b8707295ec4e48.png"
+   56430: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAItJREFUGJVjYCASMGIR+49NDSO6ghkrjzEI84vCBUM9VBkYGBgYmWCKHjyEGART5GUvz8DAwMDw9fsvFKv/7zn+huH9x/cY7kA3kUFFSpjh7cfXDAwMDAxvP76Gs2EArvDOs7cMGeFWDIL8ggweFpYMKnJqWBUyuliKwE1mYGBgeP/x … [truncated]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1909-L1910` → after: `L1909-L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1909-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1909-L1910) · [Before (L1909-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1909-L1910)

```diff
-   56165: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite.5ba52600581a348691d6.png"
+   56437: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAHhJREFUGJVjYKA2YETj/8clz4SsaJ/Bf4b3ShC8z+A/No0M//cZ/P//4+lfFLzP4P9/mGK4ic/vMDB8t0VY8N2WieH5HYRJcJlNX7oZzvMxMMRL9zLES/cynOeDiGED/8MZuv6/V/r//73S///hDF3/kd1ItK+JBgD4Yz0zZZU7wgAA … [truncated]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1912-L1913` → after: `L1912-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1912-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1912-L1913) · [Before (L1912-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1912-L1913)

```diff
-   56170: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_armour_2.fc5893e0f64b8d5ac3e4.png"
+   56440: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABr0lEQVR42u1ay00DMRAdoz1GSFwi5YpSAGmBJjhQABVAEaGCFJADTdACLgBx5YgUcTeXWOvsOv7EY+8av3faJF6P8zwzfrZHUADe75TSz5tD//3Hdf98L4WgCnFFjQMEgAAQAAJAAAhoGJ0pclIQ2w+noHqgrdP2G72c7bMzBxKLlHdz9IMQuCQETPcbwuaO … [truncated]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1915-L1916` → after: `L1915-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1915-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1915-L1916) · [Before (L1915-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1915-L1916)

```diff
-   56179: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_axe.e773e62f59f49e35de61.png"
+   56449: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFVJREFUGJVjYCASMCKx/+ORQ1W4lAehNvoLI4o8C7oVm750Y7WaCZebwhm6UJyDrJAx+gsjw0qGMlx6EW6siTL/DzXlPxbPQRRNLXLDKYmikBhFRAEA14wX3Now6ucAAAAASUVORK5CYII="
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1918-L1919` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1918-L1919) · [Before (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1918-L1919)

```diff
-   56188: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_boomerang.6f95686d5d0e668679f7.png"
+   56456: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFpJREFUGJVjYCASMELp/wTkEQrfKyHUch7+x8DAwMDAIc0MVwNXuM8A1VCrrZiKYeA/DIczdP3fZ/D//4+nf//jcRbchv/vlf7DFTIR42OSFDLikftPpDpUAABpECCj1Pj7MAAAAABJRU5ErkJggg=="
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1921-L1922` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1921-L1922) · [Before (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1921-L1922)

```diff
-   56190: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_boots.6256b0e068aef38cfd3f.png"
+   56464: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAEdJREFUGJVjYKAl+A/FWPlMyCqX8vyHK4CysZv4Xuk/zBRkNqaJ+ABM4f/3Sv8Ztr1CSGx7xcDwXgnuFAZGJIfjA4wE5MkAAPQfHdom5dvGAAAAAElFTkSuQmCC"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1924-L1925` → after: `L1924-L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1924-L1925) · [Before (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1924-L1925)

```diff
-   56196: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_bow.50ec0b8fe85dbd9816a1.png"
+   56473: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAEdJREFUGJVjYCASMOIQ/4+uBl3hfwYGBoalPAh10V8w1f0PZ+j6v5Tn/3+oBmSMahqSImxOIE4REx7PMBJSiKEImwIMN5EMAL4mHecvgdK7AAAAAElFTkSuQmCC"
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1927-L1928` → after: `L1927-L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1927-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1927-L1928) · [Before (L1927-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1927-L1928)

```diff
-   56202: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_bow_charging_2.adc653dd96a39cb7c6c7.png"
+   56476: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGdJREFUGJVjYCASMELp/4TUscBYuZmZDAwMDAyTp09nWMqD0Bf9hRFFx//czMz/UJPRMapCGK6JMkdWgKlwKc9/uOKpRW44TUVWCLfh/3+EGBMWH/5ngKhiYGREeAQ9eLAFF6q3CQEA6yAy4k0JmowAAAAASUVORK5CYII="
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1930-L1931` → after: `L1930-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1930-L1931) · [Before (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1930-L1931)

```diff
-   56204: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_bow_charging_3.71358b7d3bbea9cc466d.png"
+   56484: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGJJREFUGJVjYCASMOIQ/4+uhhGHJMNSHgg3+gtEHYrC3MxMBgYGBobJ06dj2MyELoKkiBGNhlsLxzVR5sh8VMcv5fmPLPF/apHbfzQDMBSi4P///2OYjC6ArOg/rnBkQA9LAO9lNWDOyY5PAAAAAElFTkSuQmCC"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1933-L1934` → after: `L1933-L1934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1933-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1933-L1934) · [Before (L1933-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1933-L1934)

```diff
-   56207: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_bow_charging_4.a9ad5d71a3924af76897.png"
+   56488: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGlJREFUGJVjYCASMOIQ/4+uhhGHJMNSHgg3+gtEHROyZG5mJkNuZiayAuzW5WZm/oeaDDP9P7pNyAr+10SZo2tAKFzK8x/FpKlFbiiaGZEUYnXb////GRgZGXH6mhGiBqIIPXgwnIOsEQAwGjAISzkVzwAAAABJRU5ErkJggg=="
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1936-L1937` → after: `L1936-L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1936-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1936-L1937) · [Before (L1936-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1936-L1937)

```diff
-   56209: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_chestplate.2d5738ca23dc7ebe4347.png"
+   56492: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGBJREFUGJVjYCASMELp/4TEmGCs90r/GZby/Icp+L+U5z/DeyWEWhZk4x0/f2V4xvCFgVOZG8NquImC9xgxJJHFYCYyMjAw/MdmEszNKFZve4VNHZrVhACyw/4ToYYwAAB98RWFWj26NgAAAABJRU5ErkJggg=="
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1939-L1940` → after: `L1939-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1939-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1939-L1940) · [Before (L1939-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1939-L1940)

```diff
-   56213: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_club.5c4728c817114ae61eab.png"
+   56498: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF9JREFUGJVjYCASMOIQ/4+uBpvC//sMIOqe32FgiP4CUceESxEDAwODpApCAkVhOEMXUW78v5TnP4pJThewO+9/hofu/6U8//+HM3T9R/MQQlFNlDlMEqsCuEJCCogGAPZ4HoK4bAWFAAAAAElFTkSuQmCC"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1942-L1943` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1942-L1943) · [Before (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1942-L1943)

```diff
-   56215: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_crossbow.0e6d464e31fed81da7cc.png"
+   56502: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAJBJREFUGJWNjrENgmAUhL9nQUKkYgEqClzAGdzAxEUYwUWoDB2hp3QBrV3ASqOxOQr9//ADRq+7y/fuHfwpA5D0Nmb6xhlAlkZcri/VTctzuwmI3c18IYDqplWVSICcB1Ss1sGhh/JDF0AOXIzH7OM75WMJwPl0nGxWlcg3uWZAWRrN … [truncated]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1945-L1946` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1945-L1946) · [Before (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1945-L1946)

```diff
-   56217: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_crossbow_charged.a8c5b6fbd25aa3682832.png"
+   56504: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAHlJREFUGJVjYCASMELp/4TUscBYuZmZDAwMDAyTp09nWMqD0Bf9hRFFx//czMz/UJP/MzAw/F+7Zdt/bDbBFdREmeNXuJTnP1zx1CI3FNMZGBgYWJBVr92yjYGBgYEh2McLovv/fwZGRkbcJkLUoPAxggdXcDEyEAsAC3E7EZ8Coy4A … [truncated]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1948-L1949` → after: `L1948-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1948-L1949) · [Before (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1948-L1949)

```diff
-   56226: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_crossbow_charging_2.ccc6fd26665c29cbf9ad.png"
+   56506: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAJVJREFUGJWNjjEKg0AURN+GIASsvICVRXKBnMGQLo3ghXIRK9lu2d6j5AKpFMRmUsQVNhqSgV/M8Jg/8KcMgKS3MUbfOAOQZwmP5yTrPGNVRkTdm6UQQNZ5NakEKHhAx9MZgH0gx6qk7g1F283JEDXvtgbdDwO362VzrJpUss4vL4u2 … [truncated]
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1951-L1952` → after: `L1951-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1951-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1951-L1952) · [Before (L1951-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1951-L1952)

```diff
-   56228: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_crossbow_charging_3.ee77d352da5ae801fe41.png"
+   56513: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAJFJREFUGJWNjyEOwlAQRN+SpgpVg6yqgAtwkqq6HoE7Ybbyn6An4Aw4MIimQWAGAb/wCYROssnOZGayCzNhAJIexEy/fAZQFjnHy03BnaGtE0cz2lQIoOCu/VICFDmg9WYLQBadQ1vTjEbV9c/oOWlezH0meyfBfWra2QqA6+mQBJL7 … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1954-L1955` → after: `L1954-L1955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1954-L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1954-L1955) · [Before (L1954-L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1954-L1955)

```diff
-   56230: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_crossbow_charging_4.bd08f255a9cb37588555.png"
+   56521: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAIxJREFUGJWNj70NwlAMhD+jKBVVFkiVAhZgklTpshuNU74JMgEz0EFDEUUUNEcBj+TxI3KSJZ/1+WTDQhmApIcx0y/OAMoi53i5KbgztHVCNKO9AgEU3LVfS4CiB7TZ7gDIIjm0Nc1oVF3/XD0nyaulz2RzE9w/kq6nQ+KT+2JVXR/7 … [truncated]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1957-L1958` → after: `L1957-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1957-L1958) · [Before (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1957-L1958)

```diff
-   56234: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_dagger.9dfe00c4de3c44592666.png"
+   56524: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAEJJREFUGJVjYKAn+A/FDAwMDAxMuBS9V/qPIoBN4f+lPP+xCGMq+v9e6T+KtRiKMjx0CSuqiTL/j+4BrAoJKSAaAAAOkh1tEFQbIgAAAABJRU5ErkJggg=="
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1960-L1961` → after: `L1960-L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1960-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1960-L1961) · [Before (L1960-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1960-L1961)

```diff
-   56238: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_fragment.5c003d9405ba7cb45634.png"
+   56529: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFRJREFUGJVjYKAH+A/FKIAJXdF7pf8M+wz+M2BTjGHa07+f/79X+o9iMguyon0G/xme32FgYGD4wvDt9hcGBmYcpi3l+Y/VNAYGBgZGLFbjkqMyAABF6Cbc0qdSSwAAAABJRU5ErkJggg=="
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1963-L1964` → after: `L1963-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1963-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1963-L1964) · [Before (L1963-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1963-L1964)

```diff
-   56245: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_gauntlets.3aee3a846a2e8118b4f9.png"
+   56535: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAADpJREFUGJVjYKA2YITS/wmpY4Kx3iv9Z3ivhFCPzmdC1rbtFXY2ikJ0CXQxFBOjvzBiZePyDD4xKgIAbPwUa+EKxJkAAAAASUVORK5CYII="
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1966-L1967` → after: `L1966-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1966-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1966-L1967) · [Before (L1966-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1966-L1967)

```diff
-   56247: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_helmet.a2635a1640dc3cb60cb9.png"
+   56544: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAHBJREFUGJVjYCAV8NmbMTAwMPxHxlAxDPB/Kc///++VIHgpz///DAwM/8XFdTEVPfv/5f+z/18wFDMwMDAwwVR6iWFagSzGhCxRyDiNgVOZm4GBgYEh4143iiYWdFPQFWD1CLqvkd2IohhNEKsiggAAxOM8/+nFS5cAAAAASUVORK5C … [truncated]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1969-L1970` → after: `L1969-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1969-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1969-L1970) · [Before (L1969-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1969-L1970)

```diff
-   56256: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_hoe.27d751e64b5b641dd03a.png"
+   56550: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAD9JREFUGJVjYCASMKLx/+OSQ+b8X8qDUBf9hRGbQXDT4Dicoes/mg2YGmqizJE1YVc0tciNsElUU8RAyD0kAQC2nh/DxYxT5QAAAABJRU5ErkJggg=="
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1972-L1973` → after: `L1972-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1972-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1972-L1973) · [Before (L1972-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1972-L1973)

```diff
-   56265: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_leggings.3d53e6b70de9e088c6c7.png"
+   56556: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAEVJREFUGJVjYCASMCKx/+NTw4QsspTnP8N7JQheyvMfUzXMxPdKqJKC9xixmwiThCpAARgKcQEUhdteYWeTZCLRwUM0AAByDhKuC7dy1gAAAABJRU5ErkJggg=="
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1975-L1976` → after: `L1975-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1975-L1976) · [Before (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1975-L1976)

```diff
-   56271: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_mace.0f047161964042489f89.png"
+   56561: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAExJREFUGJVjYKAQ/A9n6PrPwMDwH6+i90r//y/l+f//vdJ/3IrDGbrgipby/IeZTL6J/zM8dP8TcuP/mihzwh5YyoPH4cgKiVFEFAAALm43EPNz5UsAAAAASUVORK5CYII="
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1978-L1979` → after: `L1978-L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1978-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1978-L1979) · [Before (L1978-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1978-L1979)

```diff
-   56277: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_pickaxe.deb7543dcd9347cddeb6.png"
+   56565: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4fykPqrroL4zYDGP4j4zDGbr+L+X5/x+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAA7BkweYYr6GgAAAAASUVORK5CYII="
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1981-L1982` → after: `L1981-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1981-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1981-L1982) · [Before (L1981-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1981-L1982)

```diff
-   56282: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_shovel.5f470ae08098506d6a64.png"
+   56571: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAExJREFUGJVjYCASMOIQ/4+ujgWboqU8CHXRXyBmMWFTtOlLN8OmL90oEugKGWEmEAL/a6LM/0NN/o/FrRBFU4vckCWJUoTbSmIUEQUAjFQgtFaekj0AAAAASUVORK5CYII="
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1984-L1985` → after: `L1984-L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1984-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1984-L1985) · [Before (L1984-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1984-L1985)

```diff
-   56288: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_spear.98b74ed27d3917a3a0d3.png"
+   56576: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAEhJREFUGJVjYCASMOKR+4+sjgmXon0G/xneKyHUsuAybpWEHgMDwyW8zvmf4aH7H2r1f5yKaqLM8SogXtFSnv8EFTEQcg9JAAAPixteg6zaTwAAAABJRU5ErkJggg=="
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1987-L1988` → after: `L1987-L1988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1987-L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1987-L1988) · [Before (L1987-L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1987-L1988)

```diff
-   56295: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_sword.cc105503e5fbbeea43f8.png"
+   56583: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGNJREFUGJVjYCASMOKR+4+sjgmXon0G/xneKyHUYlP4f5/BfwbDTwwM5/kwrYZr3WeAMMXpAiNcDdzEpTwQBc/vYCrCsHIpz///UNP/Y1PAwMDA8L8myvw/mmLsCpEk8SokCACyqSTY1jTwZgAAAABJRU5ErkJggg=="
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1990-L1991` → after: `L1990-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1990-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1990-L1991) · [Before (L1990-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1990-L1991)

```diff
-   56300: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amethite_whip.6984edbba207d7a282df.png"
+   56586: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAHhJREFUGJVjYCASMCKx/+NTw4is6MDSDgZZKSG4isfP3jE4RFegGPh/Kc///1ANcHx3/ywYm4EJptJLjIFhKc9/FOuQAQtMQvAe439cipAVInvkPwMDA8Pd/bMYHj97h6Hh/1Ke///fK0HwgaUdKO7D8DWuoCEJAABi7DDFM/g9rgAA … [truncated]
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1993-L1994` → after: `L1993-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1993-L1994) · [Before (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1993-L1994)

```diff
-   56307: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/ammo.c6a8c60a869398c11bca.png"
+   56593: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFNJREFUGJVjYCAD/MdBMzAwMDAwwQT/f9DGSmOY9v886/9dHXooNLJCJnQduADRChmxeAarGkY0wf//z7MieIpqDIwCVxkYGBgY0RViMxmbGtwAAAeBIqPReJ6kAAAAAElFTkSuQmCC"
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1996-L1997` → after: `L1996-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1996-L1997) · [Before (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1996-L1997)

```diff
-   56311: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/amphibious_buggy.dd0acaae0daac69f3d5c.png"
+   56601: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAWElEQVR4nGNgoCf4D8VgwIRLUVJGIYPHggswDQwsaCbAwTOLeBSdjDBFUN1YwY4EA7CJ/z98+IDXsQLIJlrULGL4tqUPzOHyKYKzL10A2wRTh+FLFB+TBADJIx9S7JE69gAAAABJRU5ErkJggg=="
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1999-L2000` → after: `L1999-L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1999-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1999-L2000) · [Before (L1999-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1999-L2000)

```diff
-   56316: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/apple.9363f9bedbe4d68a277a.png"
+   56605: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAIFJREFUGJVjYKAQ/IdiOGDCpqA/SAW/Kc+09f/3B6n8Z2Bg+H9YUhTFVEaYosOSogw2iUUMDAwMDM83rmC4++4ZAwMDA4Pt89cMDAwMjIxIpqEYf/fdMwZlISkGqasXGRgYGBjR3QhXhA4Ykdj/D0uKwjnIpmH1EDIO4eTDpgY/AAC4 … [truncated]
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2002-L2003` → after: `L2002-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2002-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2002-L2003) · [Before (L2002-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2002-L2003)

```diff
-   56322: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/arc_caster.e98c099c46e9014fc87c.png"
+   56614: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAd0lEQVR4nGNgoBL4D8UMTEgcDPz072eG2J/fwBpAChm+/PzPcPLKI4YPE7xQ6Io/zGBjZ8X8Z2ABMaqbJ4IFTK88YDj9Zh2cZqhNY7BN5mRIW8LIwAhzg4tnEFjxnu3rsLmVEWQiXDGyBLpKsBuJATCdBE0kGgAAiXszVGFoXMQAAAAASUVORK5CYII="
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2005-L2006` → after: `L2005-L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2005-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2005-L2006) · [Before (L2005-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2005-L2006)

```diff
-   56324: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/armored_car.c3844bb5d461435b8c09.png"
+   56619: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAl0lEQVQYlY2QMQoCQQxFn+IlpplSBhZktPQQ4hHEA8geYEtr8QRia+sZbAZEFo+whakXts9WDqOO4m8Sfh4J+fCnBhlPc9zoHTrv1y/GojwAkIJ6PW0od4FGBGsMjUgcDlMIYDydY42J9am48SEdAEsHuAJowRVcQvg4TXW8AbBdzWKf+1on3gNwr2vSPpeO … [truncated]
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2008-L2009` → after: `L2008-L2009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2008-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2008-L2009) · [Before (L2008-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2008-L2009)

```diff
-   56328: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/armoured_searobin.c1e264ea51c91fc9715c.png"
+   56625: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAI5JREFUGJWVkCELg0AYhp+T5RXhMCxtIAzL9V21ujx/wH7U1t2PWJ3dIsLAPoQV29K3pHDHBX3L8/HylPeDhVGBTkKO8oXS5hgdA9AMX6rXE0BFk/S7FwCz5N+TyNCPXLMjAJf049AR9WHLre0AeLwTh6ERUtpcTsYKMBNg460To2OM … [truncated]
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2011-L2012` → after: `L2011-L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2011-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2011-L2012) · [Before (L2011-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2011-L2012)

```diff
-   56330: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/arrow.ffce0168131507e37783.png"
+   56631: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFVJREFUGJVjYCASMOIQ/4+ujgmXCbmZmQy5mZlwPk6Fk6dPJ+ic/zVR5v+h1sMwipv+MzAw/J9a5IYhiaLw////WE3AcCMjIyMDRC12gBw8/3GIkwYAkdcckVPd4qUAAAAASUVORK5CYII="
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2014-L2015` → after: `L2014-L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2014-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2014-L2015) · [Before (L2014-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2014-L2015)

```diff
-   56336: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/artisan_axe.54541da820b877a0b45a.png"
+   56639: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGdJREFUGJVjYCASMCKx/+ORQ1V47e49OEdLWQlFHRO6Fdev32C4fv0GAwMDA8PUIje4OAsuN63dso0h2McLzkc2kVFLWQlFEptbGRgYGP7XRJn/Z4B4CoYxwP+pRW44JVEUEqOIKAAAUWgcDqV808UAAAAASUVORK5CYII="
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2017-L2018` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2017-L2018) · [Before (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2017-L2018)

```diff
-   56338: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/artisan_bench.ac22bfdb3ea2760277c5.png"
+   56645: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAOeSURBVFiF1ZfPaxxlGMc/uzGdmTTJWLLJRBIUJDebf6KXKNYePOTQohGxKAke1LIIWqSIUqX0IkkrtWI0LfSgtCE99NLeBOtBl2yo2C2ioM3+KGF2drMzWzbrYfd9O+/uzGS2FYpfWHifd955v595nmfe … [truncated]
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2020-L2021` → after: `L2020-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2020-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2020-L2021) · [Before (L2020-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2020-L2021)

```diff
-   56346: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/artisan_shears.81679bb498e80a380d5c.png"
+   56652: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAQ/IdiOGDCpmh9rCfDtbv38JvUZ2vw/9rde/8ZGBgYoPR/rAqRFa2P9cSqEEVRn63BfwYGhv+6gix4rf3PwMDwX42HEVNRhT0LXIGxsTFuTzAwMPyX4MHrUeIAALdFOPYSkStxAAAAAElFTkSuQmCC"
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2023-L2024` → after: `L2023-L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2023-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2023-L2024) · [Before (L2023-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2023-L2024)

```diff
-   56350: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/ash_lionfish.fa9d5497f5cd3b4881be.png"
+   56659: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAIlJREFUGJVjYKAQ/IdiOGBEk2RgYGBgeLuthoGBgYFB2KsFXQ3D/7fbav6/3VYDM+n/uekFGKbCFZ+bXvD/7baa/1c2TfivpKwMp5GN/X9uegGDvDwPw/M/IgySLG8Ynv8RYfj19AGDUeYEBgYGBkYMN56bXsDAJq3AIMnyBsWNjOjW … [truncated]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2026-L2027` → after: `L2026-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2026-L2027) · [Before (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2026-L2027)

```diff
-   56357: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/aspen_door.2fb487c2b53ddc652b14.png"
+   56666: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAABGdBTUEAALGOfPtRkwAAAD5JREFUGJVjYCASMCKx/+NTw4IscnxLA4oKSx8Enwldu5FjPIORYzyGsRgKcQGiFbKgC5zbv5AyE4kOHqIBAE7aCOWCacEhAAAAAElFTkSuQmCC"
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2029-L2030` → after: `L2029-L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2029-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2029-L2030) · [Before (L2029-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2029-L2030)

```diff
-   56362: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/aspen_fence.b511700d79750ff47250.png"
+   56672: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUklEQVR4nGNgwAT/oRgv+H/9YMv/p+cn41T8H4ZBCvubYuB8BiQNYBNgGKYQWQym+H97ZTAcwxQii6GYSl2re+oiwRikAKYQhkHiJFuNK6hQAAB0u5CRms2THAAAAABJRU5ErkJggg=="
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2032-L2033` → after: `L2032-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2032-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2032-L2033) · [Before (L2032-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2032-L2033)

```diff
-   56368: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/aspen_fence_gate.46078b329955bea14e38.png"
+   56678: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAKCAYAAACALL/6AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgYGD4j4QZ0PjYxBj+Xz/YgiIJ4vc3xWCIMWDR8B+Lhv9YNTw9PxmOYRrQxRiQNbRXBsMxTAO6GMNwchIpEQcAuZraz8kOcdQAAAAASUVORK5CYII="
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2035-L2036` → after: `L2035-L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2035-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2035-L2036) · [Before (L2035-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2035-L2036)

```diff
-   56372: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/aspen_item_pedestal.0222ae82b12f0a89b7ab.png"
+   56683: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAIvSURBVFiF7Zcxb9NAGIafUhQc186VQlEjsVViYEKVkMrYmRF+AhIS3fgFsDOwtFIkVjZmVlgQTPwBxBYRGGhxYoIdFYWBfKezfT7nnI59pZPss3Pvc+fvXjtwoRZSSh0ppealdtRmrDVfY+AJwJvBo8K1 … [truncated]
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2038-L2039` → after: `L2038-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2038-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2038-L2039) · [Before (L2038-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2038-L2039)

```diff
-   56378: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/aspen_sapling.906f0c9e09a403e3a2e2.png"
+   56688: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAASklEQVR4nGOoWWrLgIb/I/OxScIwREFytwEM/791bR0YIyvC0AlSAFIM08hw69o6ZAwzBS6GYj+y8TBTUKyAmYBiBZIjkR0KtwIAzxiBpQfM90gAAAAASUVORK5CYII="
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2041-L2042` → after: `L2041-L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2041-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2041-L2042) · [Before (L2041-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2041-L2042)

```diff
-   56386: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/aspen_trapdoor.6d80b430f1ea4900ac7e.png"
+   56691: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAAXNSR0IArs4c6QAAAD5JREFUGJVjPL6l4T8DHsDCwMDAYOQYj1Xy3P6FDEz4dDMwMAwKBSwMDBDXMjAwMFw+dYeBgYGBQddMBa4AAPRHCzwFIq9gAAAAAElFTkSuQmCC"
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2044-L2045` → after: `L2044-L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2044-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2044-L2045) · [Before (L2044-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2044-L2045)

```diff
-   56392: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_armour_2.ac8a6daf61b537e0bb74.png"
+   56697: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACZ0lEQVR42u2bMUvDQBTH/5EsEXG04GBxE7FDEewoIujk4ubuB3AQ/BIO7mZ3cxEHBxFHBXFQpJvEQXBQUEpvjEO5ml7vknftJbbp+01N73Kveffy7r13Vw8E1pY2YwCoNE+wXF/ofv/y+IaPpQMAwH3z2sMYMoUJx6d0qjRPCG01sAWwAlgB5fQBSS6/trqf … [truncated]
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2047-L2048` → after: `L2047-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2047-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2047-L2048) · [Before (L2047-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2047-L2048)

```diff
-   56395: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_blade.b3a6b07e16ffd0c542d3.png"
+   56701: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAALElEQVR4nGNgoBTIiAb8h2G8iubf+A/GOBUiK4rKxqGQzoqQFeJVRHRQEAsATZBO18FpFhwAAAAASUVORK5CYII="
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2050-L2051` → after: `L2050-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2050-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2050-L2051) · [Before (L2050-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2050-L2051)

```diff
-   56397: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_boots.dcee00449f739124e024.png"
+   56705: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAARklEQVR4nGNgoCX4D8VY+UzIKn0ZLsMVQNlwgKJQy1AOKxtD4WmGBKxsZIX/nQwDGV69ewaXALFBYjB3MiI5HB+AqaMiAAA7oBWOis6Z/QAAAABJRU5ErkJggg=="
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2053-L2054` → after: `L2053-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2053-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2053-L2054) · [Before (L2053-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2053-L2054)

```diff
-   56404: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_bow.c00df3b6fe51442fbb5c.png"
+   56713: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAZElEQVR4nGNgIBIw4hD/j66GEZuCcsOPYM61848YNjPoYqj7b885578vw2WQYjjNgGo6RCGSJJiftnorhsL/5YYfURTNunwXRRETsmpfhsswRQxpuspYPQu3Fpt16DowgoQsAAArJDHhaEsPfAAAAABJRU5ErkJggg=="
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2056-L2057` → after: `L2056-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2056-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2056-L2057) · [Before (L2056-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2056-L2057)

```diff
-   56408: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_bow_charging_2.3bbdf7947e080555484e.png"
+   56718: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAZklEQVR4nGNgIBIwQun/hNQwwXg9PT0MuZmZYHa54Ucw9mW4jGHI/9zMTJAAHPsyXEbmIxTCcE2UOZydtnorpsJyw49wBVOL3FBMx1CIZt1/EMBQCFMEsw5JEVghLHjwBRGyGsIAAJsVRcKP7H71AAAAAElFTkSuQmCC"
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2059-L2060` → after: `L2059-L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2059-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2059-L2060) · [Before (L2059-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2059-L2060)

```diff
-   56413: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_bow_charging_3.20aea1a7e3ed266aa59b.png"
+   56723: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAZUlEQVR4nGNgIBIw4hD/j66GCU0ShhnKDT8y+DJcRtcEUZibmQnGILYvw2UUjRgKkU1OW70VQyGKgpooc9ymlRt+RLFuapEbima4QpgiJOvAGARANHLwoAcJWA0jI0QJrnDE0AgA2btGLGVhRu4AAAAASUVORK5CYII="
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2062-L2063` → after: `L2062-L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2062-L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2062-L2063) · [Before (L2062-L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2062-L2063)

```diff
-   56422: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_bow_charging_4.6f70b2179c751ab59410.png"
+   56728: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgoAL4D8VgwIRFAozLDT8y+DJchomjmpCbmQnGILYvw2UUGkMhsqlpq7diKEKxuibKHFkDqqJyw4/I1vyfWuSGYjpcIUwRknVgDAIYbkRzOLIirO7EFlwMABpFUlkHfdpGAAAAAElFTkSuQmCC"
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2065-L2066` → after: `L2065-L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2065-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2065-L2066) · [Before (L2065-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2065-L2066)

```diff
-   56425: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_chestplate.1fce9b027e87d3b74434.png"
+   56737: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAcUlEQVR4nGNgIBIwQun/hMSYYKxyw48MvgyXYQr+g9ggMRiAKwSBGX8VGJ7+/czgZBjI8NWwDsVquMLO8/wY7kIWgykEu2uSyT8GdyUXhlfvnjGYMixAcTPM4WC3Qd0IB5sZdOFqUNyID6CYSIQawgAAzuYdRIUq7Y4AAAAASUVORK5CYII="
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2068-L2069` → after: `L2068-L2069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2068-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2068-L2069) · [Before (L2068-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2068-L2069)

```diff
-   56431: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_club.bb5410ece49bd44acc7f.png"
+   56740: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAdklEQVR4nGNgIBIw4hD/j66GCZsiMw1nhnLDjwy+DJfhmtAV/rfnnMPgyLkOzNEylINLYJjI992cYf/3IDAbRqO7EWwlCIjfmMDwifMkw8HvKXA1LMimffv+hYGLk4dhM4MuA8N37J79ryNvDnI0DOMEBBUQDQD0OCFZtUdDvgAAAABJRU5ErkJggg=="
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2071-L2072` → after: `L2071-L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2071-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2071-L2072) · [Before (L2071-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2071-L2072)

```diff
-   56435: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_crossbow.894ad757435c81442631.png"
+   56746: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAdElEQVR4nGNgIBIwgoj///9DOIyM/7HJw4G8EBuI+n/0zLn/5YYf//syXP4faJsC0oSuEaEIKgnGgVgUwxWprj4IpmddvousCaEQZB1MAkkRg6aWOarVMGtgimAmQ92PXTGMb885B6uHwJIwCVhI4FKIEwAAjkFMeeWoKGEAAAAASUVORK5CYII="
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2074-L2075` → after: `L2074-L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2074-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2074-L2075) · [Before (L2074-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2074-L2075)

```diff
-   56440: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_crossbow_charged.d30c175e14df0bcba40f.png"
+   56751: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAeUlEQVR4nGNgIBIwQun/BOQZmGCM3MxMMAYBX4bLDIG2KVgN+J+bmQkShONZl+/+D7RNgfERCmG4JsocrtBMwxlToS/DZbjiqUVuKKaDFLDAVLLYTmSYNe0umJ2mqwzR/f8/AyMj3D8IU0FuglkHAsgmoisnGEwEAQBPazx+M7uOogAAAABJRU5ErkJggg== … [truncated]
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2077-L2078` → after: `L2077-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2077-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2077-L2078) · [Before (L2077-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2077-L2078)

```diff
-   56447: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_crossbow_charging_2.bcee533172cd10ba0cf8.png"
+   56755: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAdUlEQVR4nGNgIBIwgoj///9DOIyM/7HJw4G8EBuI+n/0zLn/5YYf//syXP4faJsC0oSuEaEIKvl/1uW7WBXDFamuPghXCNOEohBkHbJpMLamljmq1SBrQApgimAmQ92PqRjJuv/2nHOwegisGCYBCwlcCnECAEnEUwu8fB6lAAAAAElFTkSuQmCC"
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2080-L2081` → after: `L2080-L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2080-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2080-L2081) · [Before (L2080-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2080-L2081)

```diff
-   56453: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_crossbow_charging_3.2b649dea9ea2a1461ee7.png"
+   56757: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAjElEQVR4nGNgIBIwgoj///9DOIyM/7HJw4G8EBuI+n/0zLn/5YYf//syXP4faJsC0oSuEaEIKvl/1uW7WBXDFamuPghXCNMEUsAEU3nt/CMwfTvUnkF19UG4CZpa5mB3ssAEWGwnMsyadheuoPvGEzD97cV5dGcyILsJjO0552D1EFgxTAIWErgU4gQADyVH … [truncated]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2083-L2084` → after: `L2083-L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2083-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2083-L2084) · [Before (L2083-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2083-L2084)

```diff
-   56458: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_crossbow_charging_4.727678ef4ed3ca7b9006.png"
+   56759: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAh0lEQVR4nGNgIBIwgoj///9DOIyM/7HJw4G8EBuI+n/0zLn/5YYf//syXP4faJsC0oSuEaEIKvl/1uW7WBXDFamuPghXCNMEUsAEU3nt/CMwfTvUnkF19UG4CZpa5mB3ssAEWGwnMsyadhfdSQzfXpzHEEN2Exjbc87B6iGwYpgELCRwKcQJANUaRXuNOH4t … [truncated]
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2086-L2087` → after: `L2086-L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2086-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2086-L2087) · [Before (L2086-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2086-L2087)

```diff
-   56467: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_dagger.b15299bc6b27f0bcf0f7.png"
+   56767: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAUElEQVR4nGNgoBL4D8UMTPgUlRt+hHOYiFHEwMDAwILFKgZ7zjlgTud5fhDFiGGKmYbzf3vOOSDT4G7Dah1IIUFFOvLmMAU4FcHchlcB0QAAE8EfTXYD3gQAAAAASUVORK5CYII="
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2089-L2090` → after: `L2089-L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2089-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2089-L2090) · [Before (L2089-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2089-L2090)

```diff
-   56476: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_gauntlets.5dfc1f1d3789fb009dfa.png"
+   56775: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAR0lEQVR4nGNgoDZghNL/CaljgrF05M0ZnAwD4TIgNkgMBuAKxYSkGLjPN8ElQGyQGIZCZEXYxOAKQWAzgy5WNi7P4BOjIgAAka8NS+bPhowAAAAASUVORK5CYII="
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2092-L2093` → after: `L2092-L2093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2092-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2092-L2093) · [Before (L2092-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2092-L2093)

```diff
-   56483: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_guard.9bfd31213dc957c5c06f.png"
+   56784: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNgGFggIxrwn6CcjGjA//k3/v/HphhFDsaBCSBjZHGwwqhsiAA2DJJDsR4kAMI3L0EwjI/hJHRrYZjkoAEA5/1iYa/4Kq4AAAAASUVORK5CYII="
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2095-L2096` → after: `L2095-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2095-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2095-L2096) · [Before (L2095-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2095-L2096)

```diff
-   56488: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_handle.b5aee0598a7042b3b405.png"
+   56791: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPklEQVR4nGNgQAIyogH/kTEDLgCSnH/j//+o7P+EFUZl/wcrHowmwnyKbCJWxTDTkDFOhTDT8FqPHtjoVgMA7OxplXblXmMAAAAASUVORK5CYII="
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2098-L2099` → after: `L2098-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2098-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2098-L2099) · [Before (L2098-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2098-L2099)

```diff
-   56490: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_helmet.84145fa970c33c85a659.png"
+   56795: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAcUlEQVR4nGNgIBIwovH/45JnRFbky3CZQctQDsy5dv4Rw2YGXbgaJpgiHXlzhhl/FRjyzkCEQBpAYjBbYAoZxISkUOw8zZCAIsaCLOnHPJOB3/AomP3xvDWcjaEQpgAfALkR5BYUjCSGETTIglgVEQQA7wsjDNRna+MAAAAASUVORK5CYII="
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2101-L2102` → after: `L2101-L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2101-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2101-L2102) · [Before (L2101-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2101-L2102)

```diff
-   56493: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_leggings.e0a5e2c4a54f4edf52a8.png"
+   56798: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAUklEQVR4nGNgIBIwIrH/41PDgiyiI2/OICYkBWa/eveM4crDk3A5FIXeQrsQHCEGhisP+eFcJnR7Os/zgzE6wFCIC6AovHb+EVY2SSYSHTxEAwAlTxLczwQFTwAAAABJRU5ErkJggg=="
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2104-L2105` → after: `L2104-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2104-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2104-L2105) · [Before (L2104-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2104-L2105)

```diff
-   56496: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_mace.d8e231e41151f97a8488.png"
+   56804: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAX0lEQVR4nGNgoBD8t+ec8x9EwwSYsCnyZbjMYKERygCiYYoxFNpzzmHQMpRjuHb+EZgG8XFa68tw+X+54UcwjWw9iiIzDef/OvLmGG7EqgiXArh1UAU4FcF8hlcB0QAAkL0qKaKq3XoAAAAASUVORK5CYII="
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2107-L2108` → after: `L2107-L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2107-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2107-L2108) · [Before (L2107-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2107-L2108)

```diff
-   56502: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_shard.a44d59c7ec4302ac7068.png"
+   56813: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAWUlEQVR4nGNgoAf4D8UogAmVy/DfTMOZAYTRFTMiK9KRNwczvIV2genO8/zoaiAKfRku/3917z8Ylxt+RHECiom+DJcZPnGeBHMOfk9BUYNuLLK7MKykLgAAWM0ehd5muCUAAAAASUVORK5CYII="
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2110-L2111` → after: `L2110-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2110-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2110-L2111) · [Before (L2110-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2110-L2111)

```diff
-   56507: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_spear.a407f6d9247f5fafd613.png"
+   56819: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAATUlEQVR4nGNgIBIw4pH7j6yOCZcie845DOWGH+ECLLgUvRWbzXDiBn7n/NeRNwcpBlmNbD2qIjMNZ5gCohThtq7c8CNBRWCFxCgiCgAATiQd1mvHdEQAAAAASUVORK5CYII="
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2113-L2114` → after: `L2113-L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2113-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2113-L2114) · [Before (L2113-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2113-L2114)

```diff
-   56511: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_staff.c40c1d9c05ae0460503a.png"
+   56823: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAXUlEQVR4nGNgIBIw4pH7j6yOCYeC/74MlxnKDT/CBdEV/rfnnAPnXDv/CLd15YYf/5tpOINNRcIYJjLs/x7E4Mi5jgHJZAx//NeRN8cwCUORPeccnJIYPiWkiCgAALgOIZ4cvWKvAAAAAElFTkSuQmCC"
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2116-L2117` → after: `L2116-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2116-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2116-L2117) · [Before (L2116-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2116-L2117)

```diff
-   56519: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_sword.e20dbd57eb90f5d46cb7.png"
+   56826: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAaElEQVR4nGNgIBIw4pH7j6yOCZei599+MIAwDDBhMeG/L8NlhgnWP7GbUG74EaTwv5mGMxj7MlwG8zFMvHb+EZj+9v0LmN7MoIvTD2CToKYgewRVkY68OViBPeccDGtRFCJ7Bp+JBAEAwt0u6XQk77gAAAAASUVORK5CYII="
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2119-L2120` → after: `L2119-L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2119-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2119-L2120) · [Before (L2119-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2119-L2120)

```diff
-   56526: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/astral_whip.9f4462abda9ac2c75eca.png"
+   56831: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAd0lEQVR4nGNgIBIwIrH/41PDiKxIR96cwaqnjsFEQ4PhzI0bYDpNVxnFwP868uYgxSg4bfVWGJuBCaaSi5OHwUzDGcU6kInYAFw3jI/NRDCn3PAjXEPa6q1YTfxfbvjxvy/DZTANMmnW5bvoNiCsteecg+4h0gEABQk3ZtzKpIYAAAAASUVORK5CYII="
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2122-L2123` → after: `L2122-L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2122-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2122-L2123) · [Before (L2122-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2122-L2123)

```diff
-   56531: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/aura_xp_arrow.be64018a038a2f8d313f.png"
+   56836: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFVWlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2125-L2126` → after: `L2125-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2125-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2125-L2126) · [Before (L2125-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2125-L2126)

```diff
-   56537: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/aura_xp_fragment.28ddaee308f28f2031eb.png"
+   56842: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz/GiPxoFMnC4iWsZuRHTWwsZvKrsBijDDYzz/xQ82Ze771Jk62yVZTY+LXgL2CrrJUiUrJmS2zQc56nRjLndu753O+953TvueCJZlXN9PaAlrOMyGhImY3NKdVPVNFCHV58cdXUJ6dHopS1txsq … [truncated]
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2128-L2129` → after: `L2128-L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2128-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2128-L2129) · [Before (L2128-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2128-L2129)

```diff
-   56545: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/aura_xp_orb.bd1466398b39720c7e72.png"
+   56849: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFVWlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2131-L2132` → after: `L2131-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2131-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2131-L2132) · [Before (L2131-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2131-L2132)

```diff
-   56547: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/aura_xp_potion.11186bace88936c68f99.png"
+   56851: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFVWlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2134-L2135` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2134-L2135) · [Before (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2134-L2135)

```diff
-   56550: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/auto_miner.4d25d823dfe7fb90e517.png"
+   56855: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH5JREFUGJVjYCASMKLx/+OSR1b4PygoGkXVunVL4WqYYIqmzF3J8O3rJxQ8Ze5KuC0whQzv3r1nSK+dDzctvXY+w7t37+F8FmSrJISEGer7N8H5l5HkmJAVWmoxMlhoMjBYaELYyABuopCQINR7CAVwMSRfw4PlP5oEdi4eAABOVCWa … [truncated]
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2137-L2138` → after: `L2137-L2138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2137-L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2137-L2138) · [Before (L2137-L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2137-L2138)

```diff
-   56557: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/autominer_lunite.ceef5ac4dee892f9e0a8.png"
+   56864: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH5JREFUGJVjYCASMKLx/+OSR1b4/7NII4oq3jf1cDVMMEVBQdEMt36/R8FBQdFwW2AKGb59/cTwaGsN3LRHW2sYvn39BOezIFslISTM8Ot4P4SN5lgUhZZajAz//0P8w8jIyODh7oupkIubD+o9hP/gYki+hgfLfzQJ7Fw8AACmgyct … [truncated]
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2140-L2141` → after: `L2140-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2140-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2140-L2141) · [Before (L2140-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2140-L2141)

```diff
-   56564: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/autumn_fern.7add7b408d40f9b1198a.png"
+   56873: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVUlEQVR4nGM43CzPQAlmGL4G/MeBaW/AfxDeVSGBgvEZxECxAbsqJLBhsMaNOcLomAEdM1BswGE8gUd2GBwmxYBdWJxOAp8KBmALGCSMM/DggUipAQDh76RIBrhoAQAAAABJRU5ErkJggg=="
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2143-L2144` → after: `L2143-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2143-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2143-L2144) · [Before (L2143-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2143-L2144)

```diff
-   56569: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/azure_bluet.3bb3fd07608ff837c974.png"
+   56877: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAASklEQVR4nGP48+cPAyWYYdQABpob8B8N096A/8j41q1bYIzPIAaaGHALqtG5ygGCOzXBmC4GMCAbhE8j9Qxw7tTEh2GG4FRDsQEAxkTY+xwWt7YAAAAASUVORK5CYII="
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2146-L2147` → after: `L2146-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2146-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2146-L2147) · [Before (L2146-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2146-L2147)

```diff
-   56573: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/baked_potato.3db7976b06657923183b.png"
+   56885: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2149-L2150` → after: `L2149-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2149-L2150) · [Before (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2149-L2150)

```diff
-   56578: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/ball.02fa601ffed71f1e133a.png"
+   56887: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFNJREFUGJVjYCASMKLx/+OSR1b4vybKnEFSgp+BgYGB4fmLjwwty07C1TBiUwQDyIqZYILoitABE15ZbAqfv/iIYS0ywPAMMsDmGbhiND66PGEAACi1Gcw38n3OAAAAAElFTkSuQmCC"
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2152-L2153` → after: `L2152-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2152-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2152-L2153) · [Before (L2152-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2152-L2153)

```diff
-   56582: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bamboo_catfish.13139b1c89c37f2ffc7f.png"
+   56896: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGlJREFUGJVjYCAT/IdiDMCIrCiwQ4mBgYGBYX3FPXQ5TNP0M3n+I5kMNx2m63/tEl0GTQ12hus3fsJ1amqwM0SZnGFgYGBgZMJm9NL6b0R5BN16BgYGBgYWNI/BPXSR4QteDzHgCyKiAADTxSIch1GgEQAAAABJRU5ErkJggg=="
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2155-L2156` → after: `L2155-L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2155-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2155-L2156) · [Before (L2155-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2155-L2156)

```diff
-   56588: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banana.88b2d1063a1c204bc99e.png"
+   56899: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2158-L2159` → after: `L2158-L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2158-L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2158-L2159) · [Before (L2158-L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2158-L2159)

```diff
-   56595: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banana_seeds.06511961eb9bb212622f.png"
+   56901: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2161-L2162` → after: `L2161-L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2161-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2161-L2162) · [Before (L2161-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2161-L2162)

```diff
-   56603: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bandolier.72d57075f80a38ea53de.png"
+   56909: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAJ9JREFUGJWNkDELgmAYhB/lQyocNCqigjaHZocgh35Hi/9K6F81NDU0thQYEvKhL9oQiVZWtx133PvewZ8wXnjZptVJuZoMiKXgmKRorRu6+TR5js051XSnc5a+/3barBM1ngGwjSLWQdB4pTIqywJARNiEYXuiq0zc5EKe54gIp/2O … [truncated]
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2164-L2165` → after: `L2164-L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2164-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2164-L2165) · [Before (L2164-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2164-L2165)

```diff
-   56606: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_black.818736adadb49a716c11.png"
+   56914: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAX0lEQVR4nIyPyw2AIBBEZwkV6EG92I4HW7JhD9oCZk3WjGT5vAM8wmQZIjqJ5KmQEV2ChY59w7ys0J3dBghPHMYJ93W+B3LJn/4CrY7o/UyVQC7WT+F+PyGSd+cFXR4AAAD//17YyTIAAAAGSURBVAMAoxoVtu26C44AAAAASUVORK5CYII="
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2167-L2168` → after: `L2167-L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2167-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2167-L2168) · [Before (L2167-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2167-L2168)

```diff
-   56613: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_blue.38c28dcca835541e6ab2.png"
+   56922: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAbklEQVR4nIyPyw2AIBBEdw1nqzF2YDxYgQ1YhUersAEr8GDswFiNDWDYBDKa5TMH8oAXmDVUGANsIw6HxUnz0NP5jNTVmxx4XvZDPMYXm3al+5pkA8z/r4OQ60ilwyRTAbPv54L9PgCx2p0mqnkBAAD//wzTazMAAAAGSURBVAMAgWMYGU9m/9AAAAAASUVO … [truncated]
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2170-L2171` → after: `L2170-L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2170-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2170-L2171) · [Before (L2170-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2170-L2171)

```diff
-   56621: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_brown.3e62a10b43f0b5e5dd30.png"
+   56929: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAaUlEQVR4nIyPsQ2AIBBF/xniFtZOYiwcxgUsXcBhLIyTWLuFDYZLIF9zCr8gD3iBfw6FccT+w5G0BGkaelw4UaPRg8jzuqkn/OLYtVj2QzfE8v46CbmOKB3mNxWxxH4h3O8BFG/dWaKZGwAA//8UJ+FsAAAABklEQVQDABqBFkLtezhJAAAAAElFTkSuQmCC … [truncated]
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2173-L2174` → after: `L2173-L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2173-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2173-L2174) · [Before (L2173-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2173-L2174)

```diff
-   56627: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_cyan.b04dcb2c2cd4c987f023.png"
+   56931: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAbUlEQVR4nIyPywmAMBBEdyUtWJJ4EOzCAjwKHgWPFmAXggexJIuIZCFhlM1nDuEleSSzhgpjgG3E4bA4ae5a2puehvuQA8/LeYnH+GK9bvRMo2yA+f91EHIdqXSYZCpg9v1csN8HIFa700Q1LwAAAP//aF4QsAAAAAZJREFUAwB/SRfyrEV6TQAAAABJRU5E … [truncated]
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2176-L2177` → after: `L2176-L2177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2176-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2176-L2177) · [Before (L2176-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2176-L2177)

```diff
-   56629: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_draugr.8fac0cc71ba6aaa3cdda.png"
+   56935: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAHBJREFUGJVjYCASMCKx/+NTA1P4v8bbneGjKDcD/+uvDAwMDAzP4rIYpBZNY2jZuhPdQIb/ET4O/6Em/w+ZMvs/si0s6PZE+Dgw/PGIxrAfRSFMAcuOpRgKmbC5fsWWAzj8heROJLfhCgWEYmIU4QQAU4QiigxxVRwAAAAASUVORK5C … [truncated]
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2179-L2180` → after: `L2179-L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2179-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2179-L2180) · [Before (L2179-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2179-L2180)

```diff
-   56636: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_gray.fea3fbe6b5f41dcb5390.png"
+   56937: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAaElEQVR4nIyPOw6AIBBEdwnxThY2Flp4JUuvZKGFjYV3shDDJpDRLJ8pyANeYNZSZSywSzgcFy/N00jX01BrbjkIvKybeIwvdv1A57HLBpj/X0eh1JFqh8nGAHPo54P9PgBx2p0mqnkBAAD//+4vf2AAAAAGSURBVAMAd8wYWD+U3fAAAAAASUVORK5CYII= … [truncated]
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2182-L2183` → after: `L2182-L2183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2182-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2182-L2183) · [Before (L2182-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2182-L2183)

```diff
-   56645: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_green.266be2fd89314d38e05a.png"
+   56944: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAbklEQVR4nIyPvQmAMBCF7yRj2AmCk1jYOYYzWDqDY9hZOIkg2LlHJAcJT7n8vCJ8ST6Sd4YKY4BtxOGwOGkeerrbk5qrkwPPy36Ix/jiONW0rY9sgPn/dRByHal0mGQqYPb9XLDfByBWu9NENS8AAAD//72o7J4AAAAGSURBVAMAej8YRRl6pH0AAAAASUVO … [truncated]
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2185-L2186` → after: `L2185-L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2185-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2185-L2186) · [Before (L2185-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2185-L2186)

```diff
-   56654: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_light_blue.d7e8a246cd46a21a298c.png"
+   56947: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAY0lEQVR4nIyPyw2AIBBEZwnNWIGxAg/erMeaPNuCFXi0FMyarBnJ8nkHeITJMkR0EslTISO6BAtty4zpuKE7uw0QnjjuF851eA/kkj/9BVod0fuZKoFcrJ/C/X5CJO/OC7o8AAAA//+L0IvTAAAABklEQVQDAG4ZFzhT7U+pAAAAAElFTkSuQmCC"
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2188-L2189` → after: `L2188-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2188-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2188-L2189) · [Before (L2188-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2188-L2189)

```diff
-   56656: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_light_gray.6b03fcb4b6678989eaef.png"
+   56953: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAa0lEQVR4nIyPwQ2AIAxFC2EHN1IT19EbR266jom6kROoJwyNbRpThX8gj/5faB0UygmOHxnDRwr5roGqrWFfNiwQh3nFnKWuVDivAw3J9Jh7/zNOAXIzFi/zKyvYDL3ny8OGTaU5ap4WVHUDAAD//+TxYLEAAAAGSURBVAMAbjAeHf63XcgAAAAASUVORK5C … [truncated]
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2191-L2192` → after: `L2191-L2192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2191-L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2191-L2192) · [Before (L2191-L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2191-L2192)

```diff
-   56663: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_lime.06850d7bf46b45280bcd.png"
+   56959: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAa0lEQVR4nIyPyw2AIBBEdwlFWIR9mGgtHr159ObRWjSxD4uwCjFsAhnN8pkDecALzFqqjAV2CYfj4qV56OiZLjJrKweBl/0Uj/HF8Who62/ZAPP/6yiUOlLtMNkYYA79fLDfByBOu9NENS8AAAD//5ZduEgAAAAGSURBVAMAiSIX4lZ9B5MAAAAASUVORK5C … [truncated]
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2194-L2195` → after: `L2194-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2194-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2194-L2195) · [Before (L2194-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2194-L2195)

```diff
-   56670: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_magenta.6ac6c30cbae08d482d6a.png"
+   56964: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAaElEQVR4nIyPOw6AIBBEdw0ezEYKK0/iBSy9gCexssDGg1lg2AQymuUzBXnAC8waaowB9hmH0xKkdbJkn4Vcv8tB5O104jG+eA0HjfcsG2D+f52EWkdqHaaYDphjvxDs9wGI1+40Uc0LAAD//wwsoHkAAAAGSURBVAMAkb4Xc7DRmqUAAAAASUVORK5CYII= … [truncated]
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2197-L2198` → after: `L2197-L2198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2197-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2197-L2198) · [Before (L2197-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2197-L2198)

```diff
-   56676: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_orange.d2ae112e8836a9164737.png"
+   56973: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAcElEQVR4nIyPsQ2AIBBF75TaMIRxCRNbC3v3sLfQCVzH2jWMO1DZophAvuZUXkEeuR/4pygSBW5fMuyO1If6pqa53YmzkqoiD76s23DOR8YXTadJT+a6gPPz6xD46xi9zCcJOPt+Dux3E8BKMykocgAAAP//0IsJUgAAAAZJREFUAwBIthhaILS5rQAAAABJ … [truncated]
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2200-L2201` → after: `L2200-L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2200-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2200-L2201) · [Before (L2200-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2200-L2201)

```diff
-   56685: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_pink.e75e1acc1fccb1119678.png"
+   56977: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAc0lEQVR4nIyPMRJAMBBFdyO1UxjH0CpcwCX0CgWdzjWcQekaxhUULhBiJpnPLPKKzMvsn+SvpkA0uHnJsD0iF2qKnKZqIFIbZWnifV7W9px3jC/u/UhxXV4XcH5+7QN/HYOX+USBs+tnwX43AYw0k4IiBwAAAP//hloxAQAAAAZJREFUAwAsExhZ0koXyAAA … [truncated]
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2203-L2204` → after: `L2203-L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2203-L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2203-L2204) · [Before (L2203-L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2203-L2204)

```diff
-   56688: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_purple.28d638b24a91a932b9ad.png"
+   56980: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAbklEQVR4nIyPvQ2AIBCF75RFrBzFwgVcwQWsLK1cwBVcwMJRrJzEYLgE8jTHzyvIB3yBd4YKY4BtxOGwOGnuO6rvkZ5mkwPPy3GKx/ji1O60XoNsgPn/dRByHal0mGQqYPb9XLDfByBWu9NENS8AAAD//52bF3sAAAAGSURBVAMAgvUX2M+2epUAAAAASUVO … [truncated]
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2206-L2207` → after: `L2206-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2206-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2206-L2207) · [Before (L2206-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2206-L2207)

```diff
-   56690: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_rainbow.9141c85ae0bbfe4bb701.png"
+   56984: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAhklEQVR4nIyPsQ5AQAyGe2IwegXhEcQiZoPnYDfYvIOdVzGxiUcgNrNEJCbkLjnpRYkmd/2bfv2b6vAzdKTPF4bxT5NQHoXgNzPwzN9R1SJLA4YdK8eCeJhEgTR7gEtqKjvNYqHBvbUV0AjGm8HHQLZuAF8XYVfXK4Xou0TpM2L4pHoUSMYFAAD//0gxnpMA … [truncated]
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2209-L2210` → after: `L2209-L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2209-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2209-L2210) · [Before (L2209-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2209-L2210)

```diff
-   56693: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_red.3d9555b637b92c978255.png"
+   56992: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAaUlEQVR4nIyPyw2AIBBEdw2NGDnZiAfrsAuPdmEdHmzEE8ZSMGwCGc3ymQN5wAvMGmqMAfYZh9MSpHWeaLwdXYOVg8jbcYrH+OJue1rcIxtg/n+dhFpHah2mmA6YY78Q7PcBiNfuNFHNCwAA//8MFYf2AAAABklEQVQDAHszGD32AsNyAAAAAElFTkSuQmCC … [truncated]
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2212-L2213` → after: `L2212-L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2212-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2212-L2213) · [Before (L2212-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2212-L2213)

```diff
-   56699: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_skull.fc3206fb887990bd5c40.png"
+   56994: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGRJREFUGJVjYCASMCKx/+NTwwRTVOPtziAhKcdQ4+3OgMzGZsB/IWHx/1AJZDYDsolw8PjZc4bHz57jdyO6AlkpSQw3MjAwMDDo6xpgZaObCHMnAwMDA8O7ty+xyaMqxhNUhAEArb8exoFoh+IAAAAASUVORK5CYII="
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2215-L2216` → after: `L2215-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2215-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2215-L2216) · [Before (L2215-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2215-L2216)

```diff
-   56708: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_white.e21475c344b64a0d5c05.png"
+   56998: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAXklEQVR4nIyPywmAMBBEZ0OaULAeD7Zkt4Ie1QoiK6yMYfN5h+SFDJtJRCeRPBUyokuw0LrMOK8burPbAOGJ235gGof3QC7501+g1RG9n6kSyMX6KdzvJ0Ty7rygywMAAP//HjECZAAAAAZJREFUAwDzexhEib9IRgAAAABJRU5ErkJggg=="
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2218-L2219` → after: `L2218-L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2218-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2218-L2219) · [Before (L2218-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2218-L2219)

```diff
-   56710: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/banner_yellow.7a03d4cc88250ac5a6a0.png"
+   57001: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAcElEQVR4nIyPMRJAMBBFd0mhcwhG6Qa0CldScBnHUHAMk9YZVELMJPOZkLwi8zL7J/krKBABrj4yrI/YhLq2oWlM6dhKqovc+rzK/poPjC/uS0ZJJe8LOL+/tgFfx+BlfonA2fTTYL+HAMo1cwWdnAAAAP//cJdsNgAAAAZJREFUAwA3uhpbX8OiFwAAAABJ … [truncated]
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2221-L2222` → after: `L2221-L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2221-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2221-L2222) · [Before (L2221-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2221-L2222)

```diff
-   56718: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/barefrost_toothfish.a28fded949da1a2bf965.png"
+   57008: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAIRJREFUGJWNkDEOgzAMRR+cBDUD16qYsjKwdsiagdUT4jocoapSMXMJdyIiLkj8xZb97f9tuInqpKZnfUvUzvc0rgXgNfjMqe2mxrXMEgEIUXg4p0eidr7PE08/5PybEnYjIUrh4yhd+AtRFNDtsxTRsrP8fsya3kwyAlR/V1uZixde … [truncated]
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2224-L2225` → after: `L2224-L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2224-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2224-L2225) · [Before (L2224-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2224-L2225)

```diff
-   56725: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/barnaclejaw.c9fc7818e54ea5200344.png"
+   57011: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAJtJREFUGJWNkDEKwkAQRd+mtRbT6lVEJI3gIQKmsIuQztZiCyFFjiJB9ggB09gIktJerCdFMO6GFfKbgZnHH/6HkVKenfiYIShFegJgEU4AWKd7ABX4IICkOAOwXEUA2KCjwzbm+fpgrhcHlFLnDrg7brrD+w4gvaOpm99bnVHdHv20 … [truncated]
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2227-L2228` → after: `L2227-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2227-L2228) · [Before (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2227-L2228)

```diff
-   56729: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/basalt_pipefish.de323018a2b9465205b7.png"
+   57013: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG5JREFUGJVjYCAT/IdidDYDI7KipIxCBgYGBoZ5M/oZkNkMDAyMTNiMdXb1xBCDKfyPLCmvrIFTIcP9e7fggg/v3mA4sHsTiulwhYpKaigmKCqpMTy8e4Nh7+7tmJ5Bdx9UESO6QhQNUIBNHj8AAER8INW2QY7TAAAAAElFTkSuQmCC … [truncated]
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2230-L2231` → after: `L2230-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2230-L2231) · [Before (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2230-L2231)

```diff
-   56736: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bear_spawn_orb.ca7415cdacb8c04ec67c.png"
+   57015: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFTGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2233-L2234` → after: `L2233-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2233-L2234) · [Before (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2233-L2234)

```diff
-   56744: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bear_spawner_block_icon.04c7f2cfb80d2a296d03.png"
+   57023: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAJBJREFUGJWNkDEKwkAQRZ9ilwgSPMNvTCfkAJ7BQ4gn8jRiHbBbm60srMJgla21ya7CCutv/mfmMzN/4E/MJn6VfIuoTl2Hq0baUAMkfeh7AJLRVSOSeJgBoLVw3qeR8ygkMZhxXAbO1xuDGZJyY8T+cv95ZFrtvWfVNOy2G75rmbEN … [truncated]
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2236-L2237` → after: `L2236-L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2236-L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2236-L2237) · [Before (L2236-L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2236-L2237)

```diff
-   56753: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/beef_stew.e1fc01d28b4ab20c0a2b.png"
+   57028: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAHhJREFUGJVjYKA2YERi/8enBqbw/5nDGxnkJCRQVDx68YLBxNafgYGBgZEFJignIcFwZMJ0hjvPfzCoSHIwMDAwMNgUZMI1MSGbIBcRyMDAwMBw5/kPOBvdjf9f3T6J1YFiquYMDAwMjCieQVcMU4Tua2w+R5cnDACQAhujOPvwgQAA … [truncated]
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2239-L2240` → after: `L2239-L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2239-L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2239-L2240) · [Before (L2239-L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2239-L2240)

```diff
-   56760: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/beetroot.e34f7ff6f89b872252fa.png"
+   57030: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2242-L2243` → after: `L2242-L2243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2242-L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2242-L2243) · [Before (L2242-L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2242-L2243)

```diff
-   56769: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/beetroot_plant_stage0.09f896ff24f3d5065580.png"
+   57038: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPElEQVR4nGPIbtFloAQzjBrAMIIM+A/F9DPgP5oGnHwGahnwnxgNEYU6YEw7A7ApIBSYqAYU6IAxKQYAACEyTqJ1DOUeAAAAAElFTkSuQmCC"
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2245-L2246` → after: `L2245-L2246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2245-L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2245-L2246) · [Before (L2245-L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2245-L2246)

```diff
-   56776: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/beetroot_plant_stage1.996e6c6a559e3d4aa3d4.png"
+   57046: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAASUlEQVR4nGPIbtFloAQzjBwD/kMx/Qz4j6YBJ5+BWgb8J0ZDRKEOGNPOgAgsCggFJgO1DGAgFF20MyDZ2wAZ/4didHGc8hQbAACGM1bUYOIhnwAAAABJRU5ErkJggg=="
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2248-L2249` → after: `L2248-L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2248-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2248-L2249) · [Before (L2248-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2248-L2249)

```diff
-   56783: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/beetroot_plant_stage2.a3310b2faba622839bdc.png"
+   57054: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAaklEQVR4nGPIbtFlIAL/h2IMOQZaGfAfTQNOPgO1DPif3aIDwng1RBTqgDFtDMhqxq6AUGAyUMsABkLRRTsDkr0NkPF/KEYXxynPQLEBeSomMPwfDSPL4ZSn3IB4TjUY/o+GkeVwylNsAABiilosWHIuOwAAAABJRU5E … [truncated]
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2251-L2252` → after: `L2251-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2251-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2251-L2252) · [Before (L2251-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2251-L2252)

```diff
-   56787: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/beetroot_seeds.2c1c76d24d41a032f382.png"
+   57056: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFpJREFUGJVjYCASMOIQ/4+ujgWHBEO9ti4DAwMDQ+PVywwMDAwMTDCJaVYeDNOsPHBazYJLAmYSuhsxrEaTx/DM/zwVEwYGBgaGSXfOoMgzMRAJMEwkIE8YAACWMw9pOVZkvwAAAABJRU5ErkJggg=="
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2254-L2255` → after: `L2254-L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2254-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2254-L2255) · [Before (L2254-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2254-L2255)

```diff
-   56791: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/berry_bush_stage0.09ac0a367c3abb28554e.png"
+   57063: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGPQzXBkwIfxSpKl4D8UY1UAk/yvkeQAwgwgDJcECcJoxUiEIrAqZEFkWjHSkYEBREAxTBAuCVIAAIZ0SYgyYvOiAAAAAElFTkSuQmCC"
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2257-L2258` → after: `L2257-L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2257-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2257-L2258) · [Before (L2257-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2257-L2258)

```diff
-   56797: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bin.c268d2ca3458c5517287.png"
+   57068: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAHlJREFUGJVjYCASMKLx/+OSZ0RX0DZhEwMDAwNDVYEfiga4wr6FxxhYOLlQjPvz/RtDUbwVikIGBgaG/w0tyxjYeHgYfn35wsDGwwMzlZGBgYGBCd3RHIIiKDQMYCjEBVAU8skqMLBwcjEIqWlhKERxIw7D0IMQPwAAiYwVKgG15fIA … [truncated]
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2260-L2261` → after: `L2260-L2261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2260-L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2260-L2261) · [Before (L2260-L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2260-L2261)

```diff
-   56800: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/biomass.c9c8ad48e8735528b26e.png"
+   57070: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAoklEQVR4nGNgoAD8xybIhK4of4UdsuL/2BSCFelr68D58y5nwRWzIOsEKbp49QqDb70WQ2CIA5gNAzCFDFArGe5df8OgpCnCcKf9BMM91R8obgRbCVIAMgFkEoj91Y+H4fntH2DTQWrAJoIkdG9zMFxmeMPAwHAFrICB4Q2DG4MAw67bH8AmMsLcaBKlBGZI … [truncated]
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2263-L2264` → after: `L2263-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2263-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2263-L2264) · [Before (L2263-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2263-L2264)

```diff
-   56806: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_balloon.603c364c5460c1e96a5c.png"
+   57078: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAANElEQVR4nGNgwAT/oRgv+O/o7PFfVl4Fr+L/MEUwzIBDMYoiqihEUUyUh4hRBFNINCDfRAACOye4qxBoFwAAAABJRU5ErkJggg=="
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2266-L2267` → after: `L2266-L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2266-L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2266-L2267) · [Before (L2266-L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2266-L2267)

```diff
-   56809: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_bed.14b22f160304fdbc01e1.png"
+   57081: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABhWlDQ1BJQ0MgcHJvZmlsZQAAKJF9kT1Iw0AcxV/TSkUrDlYUUchQnSyIijhKFYtgobQVWnUwufQLmjQkKS6OgmvBwY/FqoOLs64OroIg+AHi5Oik6CIl/i8ttIjx4Lgf7+497t4BQq3EVNM3AaiaZSSiETGdWRX9r+jGAHzox4jETD2WXEzBdXzdw8PXuzDP … [truncated]
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2269-L2270` → after: `L2269-L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2269-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2269-L2270) · [Before (L2269-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2269-L2270)

```diff
-   56813: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_directional_arrow.fa00ad9034d2d6087c04.png"
+   57090: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAEpJREFUGJVjYKAA/IdiFMCETaWsvAoDumKYwv/oJqErZoQphEpggMcP7zAwMDAwYrUaG4CbiMWNcNNwaf4vK6+C1ecYColRhBMAAFoAFR0v/dt5AAAAAElFTkSuQmCC"
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2272-L2273` → after: `L2272-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2272-L2273) · [Before (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2272-L2273)

```diff
-   56815: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_heavy_paintball_gun.7be1c13ecd2f73e782e8.png"
+   57096: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAPCAYAAAA71pVKAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAfElEQVR4nGNgoBD8JwEzoPP/Ozp7gLGsvApODNPw+5UBGKNoxqcRpvn3K4P/n1epgDFcMyGNMM2foRpRNMMwLo0gl+HSDANYDYCFB0z+Mw7NKIYQG9rI4P+jBQv+n5OQwMC4bCKokZDm/8ga0Z1LUPM53DYQdjIxigYP … [truncated]
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2275-L2276` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2275-L2276) · [Before (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2275-L2276)

```diff
-   56818: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_ice_rod.1dcb8aaba5cd5e036f6e.png"
+   57098: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAS+A/FDEz4FKWkzoVzcCn87xXUgCKATeH/lNS5DC8e32B49vYxbuu8ghr+G5lG/GdgYIDTDAwMDMzo1umpOjLw8wsynDu3ieH5sysMDAwMjMhW/09JncuwbV0Dw5t3dxhEhFRgmhnRGf+R+P+RbGFkIBUAADatJ/XA … [truncated]
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2278-L2279` → after: `L2278-L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2278-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2278-L2279) · [Before (L2278-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2278-L2279)

```diff
-   56824: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_kart.2303d7b70af3d9d8fb0c.png"
+   57106: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAHBJREFUGJWNkCkSgDAMRX/RNUGAytT0KggE9zcYQMAZWhFM6YSyTL/K8rIClTI/OdFc8wWx82Dnc6AEc5dhnLAt8+tUYeclwcLOaz/TosdciiHg2Nf7jjEEEFkQ2Wx3ffvY0aRKAIC2vyTqICleVKcT3tcmZHm/acgAAAAASUVORK5C … [truncated]
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2281-L2282` → after: `L2281-L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2281-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2281-L2282) · [Before (L2281-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2281-L2282)

```diff
-   56831: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_paint_bow.fe91e1981c4e207c414e.png"
+   57111: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFUmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2284-L2285` → after: `L2284-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2284-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2284-L2285) · [Before (L2284-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2284-L2285)

```diff
-   56836: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_paint_bow_charging_2.a0533066f0a43a6e0f44.png"
+   57117: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFUmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2287-L2288` → after: `L2287-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2287-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2287-L2288) · [Before (L2287-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2287-L2288)

```diff
-   56841: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_paint_bow_charging_3.2d69e787feed862ac0f1.png"
+   57122: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFUmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2290-L2291` → after: `L2290-L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2290-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2290-L2291) · [Before (L2290-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2290-L2291)

```diff
-   56847: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_paint_bow_charging_4.ed212034f7c399645656.png"
+   57131: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFUmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2293-L2294` → after: `L2293-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2293-L2294) · [Before (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2293-L2294)

```diff
-   56852: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_paintball.bc1576091e419e16a1b3.png"
+   57138: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAU0lEQVR4nI2QMQrAMAwDr960hyz5/9O6lO4e0y24aRp8m9CBkSHJMeX+10exl9qQBIC7c1/ncGwlAUii1DauWCx22LZdie7+Kub8GROJY9LvSfMAwYsVsLRuTy4AAAAASUVORK5CYII="
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2296-L2297` → after: `L2296-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2296-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2296-L2297) · [Before (L2296-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2296-L2297)

```diff
-   56860: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_paintball_gun.72c5ceae04b2af4c55ad.png"
+   57144: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAPCAYAAAA71pVKAAAAk0lEQVR4nM2QMQ4CIRBFH8Yj2W+MDbea0O0B9hxUJtra09HSGA+ChYIj7sal0p+QMJ95M+TDr2TUPa/sLX2mGvuDBSClNEverg9fRHDOAZhteVyCtESEGGOtN18JJQ12w977t7onsNL/EVgdME6B0/FlXM67dsms8jiFPNiQn9P1WfwGQB5s6NoETWA9YKs1 … [truncated]
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2299-L2300` → after: `L2299-L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2299-L2300) · [Before (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2299-L2300)

```diff
-   56867: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_popup_tower.aafc41652c7c550a434a.png"
+   57150: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAQklEQVR4nGNgIBIwQun/hBQywRiy8ip4aSZ0nQSthunEBh4/vIMw8fHDOzgVIVvNiFUVks1Y3YjNdJI9w8CAPywZAZAXD3B9pJf8AAAAAElFTkSuQmCC"
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2302-L2303` → after: `L2302-L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2302-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2302-L2303) · [Before (L2302-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2302-L2303)

```diff
-   56873: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/black_strongbed.78efd458d8efd5fe99cb.png"
+   57153: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVklEQVR4nGNgoBD8h2L8itZu2QbGDHgU/3/9+jUcr8Wh+L+ysgYY41P8n4uLB64QhM8eP/5/8ryFKArBHJBCZAxSBMIopsF0wjRgU4SiGBnj9TEaRgEA3dRwfHoW36AAAAAASUVORK5CYII="
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2305-L2306` → after: `L2305-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2305-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2305-L2306) · [Before (L2305-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2305-L2306)

```diff
-   56877: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/blackfin_icefish.010f00a4348e54818e2f.png"
+   57157: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF1JREFUGJVjYKAl+A/FDEg0HDDBJJxdPRmcXT3hbDSNqCYqKSv/P37t///j1/7D2UrKyv8xTFRUUmM4f+cWAwMDA8PSzXcYzt+5xXDv7l2cbvzv7Or5H5/V6JpoDAD3uy1PMbNmqgAAAABJRU5ErkJggg=="
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L2308-L2309` → after: `L2308-L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L2308-L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2308-L2309) · [Before (L2308-L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L2308-L2309)

```diff
-   56886: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/blackfire_fuel_cell.c063f8056e27bf1ff31e.png"
+   57160: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAXklEQVR4nGNgIBP8R8NYwf/frw3B+PMqFTBmwKL4/7W79/6v3bINjtt7J/z3DQjFUAyWtLKx+6+qqvr//3lWMBunwu8JmmBFIHqOsTp2hcRaDVYMk4RhvD4nJnjwAgArUWZUBgPqmQAAAABJRU5ErkJggg=="
```
