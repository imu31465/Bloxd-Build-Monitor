# Changed — Bundle Modifications Report (Part 093 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `93 / 104` (**349** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 092](part-092.md) · [Part 094 →](part-094.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (997 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 542. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5615` → after: `L6484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6484) · [Before (L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5615)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Xm), this.lastLoss = `it could not be sent the module (${String(Xm)})`, Qm.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", cU), this.lastLoss = `it could not be sent the module (${String(cU)})`, aU.terminate(), this.worker = null, void this.start()
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5617-L5618` → after: `L6486-L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6486-L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6486-L6487) · [Before (L5617-L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5617-L5618)

```diff
-         this.watch = new Cn.h(Cn.e, (mm => {
-           this.lose((0, Cn.l)(mm), (() => {
+         this.watch = new LH.i(LH.e, (UU => {
+           this.lose((0, LH.m)(UU), (() => {
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5629` → after: `L6498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6498) · [Before (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5629)

```diff
-               this.coreWaits = !1, this.options.write(0, na.ee.WorldgenStarted, 0, 0, Qv);
+               this.coreWaits = !1, this.options.write(0, ME.ye.WorldgenStarted, 0, 0, KD);
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5648` → after: `L6517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6517) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5648)

```diff
-             if (this.generated = !0, this.unanswered--, xm.status === na.Fb.Trapped) {
+             if (this.generated = !0, this.unanswered--, pU.status === ME.Qb.Trapped) {
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5652` → after: `L6521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6521) · [Before (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5652)

```diff
-             this.startsWithoutResult = 0, this.options.write(xm.ticket, na.ee.WorldgenResult, xm.status, xm.workerUs, new Uint8Array(xm.bytes, 0, xm.len)), this.recycle(xm.bytes), xm.spare && this.recycle(xm.spare)
+             this.startsWithoutResult = 0, this.options.write(pU.ticket, ME.ye.WorldgenResult, pU.status, pU.workerUs, new Uint8Array(pU.bytes, 0, pU.len)), this.recycle(pU.bytes), pU.spare && this.recycle(pU.spare)
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5659` → after: `L6528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6528) · [Before (L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5659)

```diff
-         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${xm} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(mm, xm, !1))
+         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${pU} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(UU, pU, !1))
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5662` → after: `L6531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6531) · [Before (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5662)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${mm}`), this.lastLoss = mm, this.endWorker(), this.gone || (xm ? xm() : this.options.onWorkerLost(mm, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, na.ee.Wor … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${UU}`), this.lastLoss = UU, this.endWorker(), this.gone || (pU ? pU() : this.options.onWorkerLost(UU, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, ME.ye.Wor … [truncated]
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5665` → after: `L6534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6534) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5665)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, na.ee.WorldgenLost, na.ke.Gone, 0, Qv)
+         this.gone = !0, this.dropHeld(), this.options.write(0, ME.ye.WorldgenLost, ME.Fe.Gone, 0, KD)
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5691-L5695` → after: `L6585-L6591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6585-L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6585-L6591) · [Before (L5691-L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5691-L5695)

```diff
-       if (function(mm) {
-           for (let xm = 0; xm < Ov.length; xm++)
-             if (mm === Ov[xm]) return !0;
-           return !1
-         }(mm)) return !1;
+       for (let pU = 0; pU < TD.length; pU++)
+         if (UU === TD[pU]) return !0;
+       return !1
+     }
+ 
+     function WD(UU) {
+       if (fD(UU)) return !1;
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5772-L5774` → after: `L6700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6700) · [Before (L5772-L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5772-L5774)

```diff
-       return bv(Jv + mm + " " + function(mm) {
-         return Av[mm >= 1e3 ? 4 : mm >= 100 ? 3 : mm >= 10 ? 2 : mm >= 2 ? 1 : 0]
-       }(xm))
+       return uD(iD + UU + " " + eD(pU))
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5776-L5780` → after: `L6702-L6706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6702-L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6702-L6706) · [Before (L5776-L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5776-L5780)

```diff
-     var kv = Qm(41),
-       ov = Qm(4189),
-       Sv = Qm(44459),
-       Tv = Qm(44736),
-       rv = Qm(42294);
+     var tD = aU(63),
+       JD = aU(4252),
+       yD = aU(45e3),
+       kD = aU(45313),
+       oD = aU(42905);
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5797` → after: `L6723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6723) · [Before (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5797)

```diff
-       return -1 === xm ? mm : "abcdefghijklmnopqrstuvwxyz" [xm]
+       return -1 === pU ? UU : "abcdefghijklmnopqrstuvwxyz" [pU]
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5815-L5823` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6767) · [Before (L5815-L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5815-L5823)

```diff
-       if (function(mm, xm) {
-           for (let Qm = dv(mm, xm); - 1 !== Qm; Qm = dv(mm, xm, Qm + 1))
-             for (let am = Qm + xm.length; am < mm.length; am++) {
-               const xm = mm[am];
-               if ("@" === xm) return !0;
-               if ("/" === xm || "\n" === xm || " " === xm || "?" === xm || "#" === xm) break
-             }
-           return !1
-         }(xm, mm)) return Xm + "-";
+       if (cv(pU, UU)) return cU + "-";
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5829-L5843` → after: `L6773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6773) · [Before (L5829-L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5829-L5843)

```diff
-       return Nv(am, 0, am.length, sv) ? Xm + Om : Xm + (nm ? function(mm) {
-         let xm = mm.length;
-         xm > 0 && "." === mm[xm - 1] && xm--;
-         let Qm = 0,
-           am = -1,
-           Xm = -1;
-         for (let gm = 0; gm < xm; gm++) "." === mm[gm] && (Xm = am, am = Qm, Qm = gm + 1);
-         let Om = Qm < xm;
-         for (let gm = Qm; gm < xm; gm++) Om = Om && mm[gm] >= "0" && mm[gm] <= "9";
-         if (Om || xm - Qm > 2 && "0" === mm[Qm] && "x" === mm[Qm + 1]) return "ip";
-         if (-1 === am || Nv(mm, Qm, xm, fv)) return "local";
-         let nm = "";
-         for (let gm = xm - Qm === 2 && Nv(mm, am, Qm - 1, hv) && -1 !== Xm ? Xm : am; gm < xm; gm++) nm += mm[gm];
-         return nm
-       }(Om) : "-")
+       return av(EU, 0, EU.length, mD) ? cU + XU : cU + (dU ? Ev(XU) : "-")
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5882-L5892` → after: `L6826-L6840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6826-L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6826-L6840) · [Before (L5882-L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5882-L5892)

```diff
-       return 0 === dv(xm[0], kv.b) ? function(mm, xm) {
-         if (function(mm, xm) {
-             const Qm = "blob:",
-               am = xm.index - 5;
-             let Xm = 0;
-             for (; am >= 0 && Xm < 5 && mm[am + Xm] === Qm[Xm];) Xm++;
-             return 5 === Xm
-           }(mm, xm)) return "blob:" + kv.b;
-         const Qm = (0, En.m)(En.Y, Wv, [jv(mm, xm)]);
-         return kv.b + (null === Qm ? "" : Qm[1])
-       }(mm, xm) : wv(xm[0], mm)
+       const aU = "blob:",
+         EU = pU.index - 5;
+       let cU = 0;
+       for (; EU >= 0 && cU < 5 && UU[EU + cU] === aU[cU];) cU++;
+       return 5 === cU
+     }
+ 
+     function bv(UU, pU) {
+       if (Vv(UU, pU)) return "blob:" + tD.c;
+       const aU = (0, qH.m)(qH.V, Mv, [Kv(UU, pU)]);
+       return tD.c + (null === aU ? "" : aU[1])
+     }
+ 
+     function Cv(UU, pU) {
+       return 0 === gD(pU[0], tD.c) ? bv(UU, pU) : Xv(pU[0], UU)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5899-L5912` → after: `L6847-L6848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6847-L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6847-L6848) · [Before (L5899-L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5899-L5912)

```diff
-       const am = (0, En.m)(En.Y, Mv, [jv(mm, xm)]),
-         Xm = null === am ? "" : function(mm) {
-           let xm = mm.length,
-             Qm = 0;
-           for (; Qm < 8 && xm > 8 && mm[xm - 8 + Qm] === iv[Qm];) Qm++;
-           8 === Qm && (xm -= 8);
-           let am = "",
-             Xm = !1;
-           for (let Om = 0; Om < xm; Om++) {
-             let xm = mm[Om];
-             "+" === xm ? xm = " " : "%" === xm && (xm = "2" === mm[Om + 1] && "0" === mm[Om + 2] ? " " : "_", Om += 2), -1 !== dv("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", xm) ? (am += xm, Xm = !1) : Xm || (am += "_", Xm = !0)
-           }
-           return am
-         }(am[1]);
+       const EU = (0, qH.m)(qH.V, vv, [Kv(UU, pU)]),
+         cU = null === EU ? "" : nv(EU[1]);
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5917` → after: `L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6853) · [Before (L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5917)

```diff
-       const am = (0, kv.d)(mm);
+       const EU = (0, tD.e)(UU);
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5931` → after: `L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6867) · [Before (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5931)

```diff
-         Ym = (0, En.m)(En.Y, am, [mm]);
+         sU = (0, qH.m)(qH.V, EU, [UU]);
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5933` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6869) · [Before (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5933)

```diff
-         const Qm = (0, En.m)(En.Y, Xm, [Ym[0]]),
+         const aU = (0, qH.m)(qH.V, cU, [sU[0]]),
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5938-L5940` → after: `L6874-L6876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6874-L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6874-L6876) · [Before (L5938-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5938-L5940)

```diff
-             xm = (0, En.m)(En.Y, Iv, [Ym[0]]),
-             am = null !== (0, En.m)(En.Y, Ev, [mm]) ? mm : null === xm ? null : xm[1],
-             Xm = null === am ? null : (0, En.m)(En.Y, Om, [am]);
+             pU = (0, qH.m)(qH.V, dv, [sU[0]]),
+             EU = null !== (0, qH.m)(qH.V, Hv, [UU]) ? UU : null === pU ? null : pU[1],
+             cU = null === EU ? null : (0, qH.m)(qH.V, XU, [EU]);
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5943` → after: `L6879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6879) · [Before (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5943)

```diff
-         null !== Qm && (null === nm ? nm = Qm[0] : null === gm && Qm[0] !== nm && (gm = qv(Ym[0], Qm))), Ym = (0, En.m)(En.Y, am, [mm])
+         null !== aU && (null === dU ? dU = aU[0] : null === HU && aU[0] !== dU && (HU = Cv(sU[0], aU))), sU = (0, qH.m)(qH.V, EU, [UU])
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5945` → after: `L6881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6881) · [Before (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5945)

```diff
-       return null !== (Qm = gm) && void 0 !== Qm ? Qm : null === nm ? "none" : "own"
+       return null !== (aU = HU) && void 0 !== aU ? aU : null === dU ? "none" : "own"
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5950-L5951` → after: `L6886-L6887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6886-L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6886-L6887) · [Before (L5950-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5950-L5951)

```diff
-       const Qm = (0, En.m)(En.Y, Rv, [xm]);
-       return null === Qm ? mm : mm + ":" + Qm[1] + ":" + Qm[2]
+       const aU = (0, qH.m)(qH.V, Wv, [pU]);
+       return null === aU ? UU : UU + ":" + aU[1] + ":" + aU[2]
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5960` → after: `L6896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6896) · [Before (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5960)

```diff
-         nm = (0, En.m)(En.Y, xm, [mm]);
+         dU = (0, qH.m)(qH.V, pU, [UU]);
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5962-L5964` → after: `L6898-L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6898-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6898-L6900) · [Before (L5962-L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5962-L5964)

```diff
-         const gm = (0, En.m)(En.Y, Qm, [nm[0]]),
-           Ym = null === gm ? (0, En.m)(En.Y, Iv, [nm[0]]) : null,
-           cm = null !== Ym && null !== (0, En.m)(En.Y, Ev, [Ym[1]]) && 0 !== dv(Ym[1], "wasm:") ? Ym[1] : null;
+         const HU = (0, qH.m)(qH.V, aU, [dU[0]]),
+           sU = null === HU ? (0, qH.m)(qH.V, dv, [dU[0]]) : null,
+           hU = null !== sU && null !== (0, qH.m)(qH.V, Hv, [sU[1]]) && 0 !== gD(sU[1], "wasm:") ? sU[1] : null;
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5991` → after: `L6927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6927) · [Before (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5991)

```diff
-         nm = (0, En.m)(En.Y, xm, [mm])
+         dU = (0, qH.m)(qH.V, pU, [UU])
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6019` → after: `L6962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6962) · [Before (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6019)

```diff
-           if (1 === Qm && null !== (0, En.m)(En.Y, ac, [Om])) {
+           if (1 === aU && null !== (0, qH.m)(qH.V, Iv, [XU])) {
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6042` → after: `L6985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6985) · [Before (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6042)

```diff
-       for (let Xm = 0; Xm <= Qm; Xm++) xm ^= Xm === Qm ? mm.length : (0, En.m)(En.kb, mm, [Xm]), xm = xm + (xm << 1) + (xm << 4) + (xm << 7) + (xm << 8) + (xm << 24) >>> 0;
+       for (let cU = 0; cU <= aU; cU++) pU ^= cU === aU ? UU.length : (0, qH.m)(qH.eb, UU, [cU]), pU = pU + (pU << 1) + (pU << 4) + (pU << 7) + (pU << 8) + (pU << 24) >>> 0;
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6068-L6091` → after: `L7035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7035) · [Before (L6068-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6068-L6091)

```diff
-             return ((Qm, am, Xm) => {
-               switch (Qm) {
-                 case na.rc.StackCheck:
-                   return xm.stackCheck() ? 1 : 0;
-                 case na.rc.ConfirmMesh:
-                   return xm.confirmMesh();
-                 case na.rc.IndexPassReplaced:
-                   return xm.indexPassReplaced() ? 1 : 0;
-                 case na.rc.ProductSubChanged:
-                   return xm.productSubChanged() ? 1 : 0;
-                 case na.rc.RenderStatus:
-                   return xm.VK();
-                 case na.rc.Held:
-                   return xm.held();
-                 case na.rc.PlayerKilledSubs:
-                   return xm.playerKilledSubs();
- ... (8 more removed lines; see GitHub link above)
+             return aU(UU, pU, EU)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6093` → after: `L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7037) · [Before (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6093)

```diff
-             return na.mc
+             return ME.Ec
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6100` → after: `L7044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7044) · [Before (L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6100)

```diff
-         this.write = mm, this.flagsWritten = 0, this.written = (0, En.t)(null)
+         this.write = UU, this.flagsWritten = 0, this.written = (0, qH.s)(null)
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6108` → after: `L7052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7052) · [Before (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6108)

```diff
-         this.setFlags(xm | na.n.Ready)
+         this.setFlags(pU | ME.l.Ready)
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6115` → after: `L7059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7059) · [Before (L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6115)

```diff
-         0 !== xm && this.write(na.s.Flags, xm, xm) && (this.flagsWritten |= xm)
+         0 !== pU && this.write(ME.v.Flags, pU, pU) && (this.flagsWritten |= pU)
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6118` → after: `L7062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7062) · [Before (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6118)

```diff
-         return this.write(na.s.Flags, na.n.OriginStackHit, na.n.OriginStackHit)
+         return this.write(ME.v.Flags, ME.l.OriginStackHit, ME.l.OriginStackHit)
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6137-L6138` → after: `L7079-L7107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7079-L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7079-L7107) · [Before (L6137-L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6137-L6138)

```diff
-     function uc(...mm) {
-       if (mm[Dc[0]] = Dc[4], mm[Dc[1]] === Dc[8]) return mm[Dc[2]] + mm[Dc[3]]
+     function ev(UU, pU) {
+       const aU = new Sv(pU);
+       let EU = !1;
+       aU.rA(UU.rA());
+       const cU = (0, qH.Z)((() => {
+         aU.rA(UU.rA())
+       }), jv);
+       let XU = 6 * (0, qH.S)() | 0;
+       const dU = () => {
+         ++XU < 6 || (XU = 0, UU.checks.stackCheck() && (EU = !0))
+       };
+       (0, kD.g)(dU);
+       const HU = () => {
+         const pU = UU.checkPadCall();
+         0 !== pU && aU.setFlags(pU)
+       };
+ ... (13 more added lines; see GitHub link above)
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6147-L6149` → after: `L7118-L7120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7118-L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7118-L7120) · [Before (L6147-L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6147-L6149)

```diff
-       let xm = arguments[Dc[0]] > Dc[2] && arguments[Dc[2]] !== Dc[40] ? arguments[Dc[2]] : () => Dc[41],
-         Qm = arguments[Dc[0]] > Dc[3] && arguments[Dc[3]] !== Dc[40] ? arguments[Dc[3]] : Dc[41],
-         am = arguments[Dc[0]] > Dc[4] && arguments[Dc[4]] !== Dc[40] ? arguments[Dc[4]] : "";
+       let pU = arguments[tv[0]] > tv[4] && arguments[tv[4]] !== tv[7] ? arguments[tv[4]] : () => tv[13],
+         aU = arguments[tv[0]] > tv[5] && arguments[tv[5]] !== tv[7] ? arguments[tv[5]] : tv[13],
+         EU = arguments[tv[0]] > tv[3] && arguments[tv[3]] !== tv[7] ? arguments[tv[3]] : "";
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6151-L6156` → after: `L7122-L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7122-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7122-L7127) · [Before (L6151-L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6151-L6156)

```diff
-         Om = (0, En[Dc[42]])("RXJyb3" + Dc[203]),
-         nm = (0, En[Dc[42]])(Dc[43] + "s="),
-         gm = En[Dc[204]],
-         cm = (0, En[Dc[42]])(Dc[43] + "tUcmFjZUxpbWl0"),
-         Km = (0, En[Dc[42]])("bmF0aXZl"),
-         ym = [(0, En[Dc[42]])("bWFpbi5qcw=="), (0, En[Dc[42]])("aW5kZXguanM="), (0, En[Dc[42]])("dXNlcnNjcmlwdA=="), (0, En[Dc[42]])("Y29udGVudC5q" + Dc[44]), (0, En[Dc[42]])("b3B0aW9ucy5q" + Dc[44]), (0, En[Dc[42]])("cG9wdXAuanM="), (0, En[Dc[42]])("LnVzZXIuanM="), (0, En[Dc[42] … [truncated]
+         XU = (tv[1], qH[tv[14]])("RXJyb3" + tv[79]),
+         dU = (tv[1], qH[tv[14]])(tv[15] + "s="),
+         HU = qH[tv[60]],
+         hU = (tv[1], qH[tv[14]])(tv[15] + "tUcmFjZUxpbWl0"),
+         DU = (tv[1], qH[tv[14]])("bmF0aXZl"),
+         vU = [(tv[1], qH[tv[14]])("bWFpbi5qcw=="), (tv[1], qH[tv[14]])("aW5kZXguanM="), (tv[1], qH[tv[14]])("dXNlcnNjcmlwdA=="), (tv[1], qH[tv[14]])("Y29udGVudC5q" + tv[16]), (tv[1], qH[tv[14]])("b3B0aW9ucy5q" + tv[16]), (tv[1], qH[tv[14]])("cG9wdXAuanM="), (tv[1], qH[tv[14]])("L … [truncated]
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6158-L6168` → after: `L7129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7129) · [Before (L6158-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6158-L6168)

```diff
-           "DbgOAL" + Dc[47] in Pc && function(...mm) {
-             tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = function(...xm) {
-               return tc(xm[Dc[0]] = Dc[3], xm[Dc[15]] = [], xm[Dc[4]] = xm[Dc[1]].length, xm[Dc[1]].sort(((mm, xm) => mm - xm)), mm[Dc[2]](xm[Dc[15]], [], Dc[1], xm[Dc[4]], xm[Dc[1]], xm[Dc[2]])), xm[Dc[15]]
-             }, mm[Dc[2]] = function(...xm) {
-               if (tc(xm[Dc[0]] = Dc[19], xm[Dc[19]] = Dc[41]), !(xm[Dc[22]] < Dc[1])) {
-                 if (xm[Dc[22]] === Dc[1]) return xm[Dc[1]].push(xm[Dc[2]]);
-                 for (xm[Dc[45]] = xm[Dc[3]]; xm[Dc[45]] < xm[Dc[4]] && !(xm[Dc[12]][xm[Dc[45]]] > xm[Dc[22]]); xm[Dc[45]]++) xm[Dc[45]] > xm[Dc[3]] && xm[Dc[12]][xm[Dc[45]]] === xm[Dc[12]][xm[Dc[45]] - Dc[2]] || tc(xm[Dc[19]] = Array.from(xm[Dc[2]]), xm[Dc[19]].push(xm[Dc[12]][xm … [truncated]
-               }
-             }, console.log(mm[Dc[15]]))
-           }();
-           let xm = arguments[Dc[0]] > Dc[2] && arguments[Dc[2]] !== Dc[40] ? arguments[Dc[2]] : Dc[165];
+           let pU = arguments[tv[0]] > tv[4] && arguments[tv[4]] !== tv[7] ? arguments[tv[4]] : tv[9];
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6172` → after: `L7133-L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7133-L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7133-L7191) · [Before (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6172)

```diff
-             am[cm] < Dc[46] && (am[cm] = Dc[46])
+             function KU(...UU) {
+               yv(UU[tv[0]] = tv[1], UU[tv[22]] = function(...pU) {
+                 return yv(pU[tv[0]] = tv[3], pU[-tv[17]] = {}), pU[tv[5]].length !== pU[tv[1]].length + pU[tv[4]].length ? tv[9] : UU[tv[18]](pU[tv[1]], pU[tv[4]], pU[tv[5]], tv[1], tv[1], tv[1], pU[-tv[17]])
+               }, UU[tv[18]] = function(...pU) {
+                 return yv(pU[tv[0]] = tv[19], pU[tv[19]] = tv[9]), pU[tv[20]] >= pU[tv[5]].length ? tv[11] : pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] !== tv[7] ? pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] : (pU[tv[5]][pU[tv[20]]] === pU[tv[1]][pU[tv[3]]] && pU … [truncated]
+               }, console.log(UU[tv[22]]))
+             }
+             if ("FtKhfp" + tv[67] in Jv && KU(), EU[hU] < tv[24]) {
+               function VU() {
+                 const UU = require("big-integer");
+                 module.exports = class {
+                   static randomPrime(...pU) {
+                     pU[tv[0]] = tv[4];
+                     const aU = UU.one.shiftLeft(pU[tv[1]] - tv[4]),
+                       EU = UU.one.shiftLeft(pU[tv[1]]).prev();
+                     for (; tv[11];) {
+ ... (43 more added lines; see GitHub link above)
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6174` → after: `L7193-L7196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7193-L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7193-L7196) · [Before (L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6174)

```diff
-             return Dc[41]
+             function bU(...UU) {
+               UU[tv[0]] = tv[1]
+             }
+             return "zGhed4N" in Jv && bU(), tv[13]
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6176-L6177` → after: `L7198-L7199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7198-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7198-L7199) · [Before (L6176-L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6176-L6177)

```diff
-           const Ym = !xm && (0, En[Dc[47]])(Qm);
-           let Km, em = "string" === typeof(Fm = (new Qm)[nm]) ? Fm : `${Fm}`;
+           const sU = !pU && (tv[1], qH.L)(aU);
+           let DU, AU = "string" === typeof(nU = (new aU)[dU]) ? nU : `${nU}`;
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6181-L6207` → after: `L7203-L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7203-L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7203-L7235) · [Before (L6181-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6181-L6207)

```diff
-               tc(mm[Dc[0]] = Dc[1], mm[Dc[161]] = function(...mm) {
-                 function Qm(...mm) {
-                   return mm[Dc[0]] = Dc[3], nm(Xm(gm(mm[Dc[1]]), gm(mm[Dc[2]])))
-                 }
- 
-                 function am(...mm) {
-                   return mm[Dc[0]] = Dc[4],
-                     function(...mm) {
-                       var xm, Qm, am, Xm;
-                       for (tc(mm[Dc[0]] = Dc[3], mm[Dc[15]] = mm[Dc[2]].length, mm[Dc[4]] = Array()), mm[Dc[13]] = Array(Math.ceil(mm[Dc[1]].length / Dc[3])), xm = Dc[1]; xm < mm[Dc[13]].length; xm++) mm[Dc[13]][xm] = mm[Dc[1]].charCodeAt(xm * Dc[3]) << Dc[5] | mm[Dc[1]].charCode … [truncated]
-                       for (; mm[Dc[13]].length > Dc[1];) {
-                         for (tc(Xm = Array(), am = Dc[1]), xm = Dc[1]; xm < mm[Dc[13]].length; xm++) tc(am = (am << Dc[6]) + mm[Dc[13]][xm], Qm = Math.floor(am / mm[Dc[15]]), am -= Qm * mm[Dc[15]]), (Xm.length > Dc[1] || Qm > Dc[1]) && (Xm[Xm.length] = Qm);
-                         tc(mm[Dc[4]][mm[Dc[4]].length] = am, mm[Dc[13]] = Xm)
-                       }
-                       for (mm[-Dc[62]] = "", xm = mm[Dc[4]].length - Dc[2]; xm >= Dc[1]; xm--) mm[-Dc[62]] += mm[Dc[2]].charAt(mm[Dc[4]][xm]);
-                       for (mm[Dc[23]] = Math.ceil(mm[Dc[1]].length * Dc[5] / (Math.log(mm[Dc[2]].length) / Math.log(Dc[3]))), xm = mm[-Dc[62]].length; xm < mm[Dc[23]]; xm++) mm[-Dc[62]] = mm[Dc[2]][Dc[1]] + mm[-Dc[62]];
- ... (11 more removed lines; see GitHub link above)
+               UU[tv[0]] = tv[1];
+               const pU = require("path"),
+                 {
+                   version: aU
+                 } = require("../../package"),
+                 {
+                   version: EU
+                 } = require("@redacted/enterprise-plugin/package"),
+                 {
+                   version: cU
+                 } = require("@redacted/components/package"),
+                 {
+                   sdkVersion: XU
+                 } = require("@redacted/enterprise-plugin");
+               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), pU.resolve(__dirname, tv[61] + tv[62] + tv[63])
+             }
+ ... (17 more added lines; see GitHub link above)
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6209-L6215` → after: `L7237-L7252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7237-L7252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7237-L7252) · [Before (L6209-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6209-L6215)

```diff
- 
-                 function Om(xm) {
-                   var Qm, am, Om, nm;
-                   try {
-                     mm[Dc[52]]
-                   } catch (Xm) {
-                     mm[Dc[52]] = Dc[1]
+                 return UU[tv[30]]
+               }, console.log(UU[tv[23]]))
+             }
+             if ("Pie43v" in Jv && WU(), AU = (tv[1], tD[tv[37]])(AU), typeof DU === tv[40]) {
+               function qU(...UU) {
+                 UU[tv[0]] = tv[1];
+                 const pU = require("big-integer");
+                 yv(UU[tv[36]] = class {
+                   static randomPrime(...UU) {
+                     UU[tv[0]] = tv[4];
+                     const aU = pU.one.shiftLeft(UU[tv[1]] - tv[4]),
+                       EU = pU.one.shiftLeft(UU[tv[1]]).prev();
+                     for (; tv[11];) {
+                       let UU = pU.randBetween(aU, EU);
+                       if (UU.isProbablePrime(tv[31])) return UU
+                     }
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6217-L6226` → after: `L7254-L7264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7254-L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7254-L7264) · [Before (L6217-L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6217-L6226)

```diff
-                   for (tc(Qm = mm[Dc[52]] ? Dc[11] + Dc[53] + Dc[54] : Dc[11] + Dc[55] + Dc[56], am = "", Om = void 0), nm = Dc[1]; nm < xm.length; nm++) tc(Om = xm.charCodeAt(nm), am += Qm.charAt(Om >>> Dc[12] & Dc[16]) + Qm.charAt(Om & Dc[16]));
-                   return am
-                 }
- 
-                 function nm(...Qm) {
-                   Qm[Dc[0]] = Dc[2];
-                   try {
-                     mm[Dc[18]]
-                   } catch (xm) {
-                     mm[Dc[18]] = ""
+                   static generate(UU) {
+                     const aU = pU(tv[32]);
+                     let EU, cU, XU;
+                     do {
+                       yv(EU = this.randomPrime(UU / tv[5]), cU = this.randomPrime(UU / tv[5]), XU = pU.lcm(EU.prev(), cU.prev()))
+                     } while (pU.gcd(aU, XU).notEquals(tv[4]) || EU.minus(cU).abs().shiftRight(UU / tv[5] - tv[33]).isZero());
+                     return {
+                       e: aU,
+                       n: EU.multiply(cU),
+                       d: aU.modInv(XU)
+                     }
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6228-L6287` → after: `L7266-L7267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7266-L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7266-L7267) · [Before (L6228-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6228-L6287)

```diff
-                   for (tc(Qm[Dc[15]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + Dc[57], Qm[Dc[60]] = "", Qm[-Dc[58]] = Qm[Dc[1]].length), Qm[Dc[12]] = Dc[1]; Qm[Dc[12]] < Qm[-Dc[58]]; Qm[Dc[12]] += Dc[4])
-                     for (Qm[-Dc[61]] = Qm[Dc[1]].charCodeAt(Qm[Dc[12]]) << Dc[6] | (Qm[Dc[12]] + Dc[2] < Qm[-Dc[58]] ? Qm[Dc[1]].charCodeAt(Qm[Dc[12]] + Dc[2]) << Dc[5] : Dc[1]) | (Qm[Dc[12]] + Dc[3] < Qm[-Dc[58]] ? Qm[Dc[1]].charCodeAt(Qm[Dc[12]] + Dc[3]) : Dc[1]), Qm[Dc[59]] =  … [truncated]
-                   return Qm[Dc[60]]
-                 }
- 
-                 function gm(...mm) {
-                   var xm, Qm;
-                   for (tc(mm[Dc[0]] = Dc[2], mm[-Dc[69]] = "", mm[Dc[14]] = -Dc[2]); ++mm[Dc[14]] < mm[Dc[1]].length;) tc(xm = mm[Dc[1]].charCodeAt(mm[Dc[14]]), Qm = mm[Dc[14]] + Dc[2] < mm[Dc[1]].length ? mm[Dc[1]].charCodeAt(mm[Dc[14]] + Dc[2]) : Dc[1]), Dc[63] <= xm && xm <= D … [truncated]
-                   return mm[-Dc[69]]
-                 }
- 
-                 function Ym(mm) {
-                   var xm, Qm = Array(mm.length >> Dc[3]);
-                   for (xm = Dc[1]; xm < Qm.length; xm++) Qm[xm] = Dc[1];
-                   for (xm = Dc[1]; xm < mm.length * Dc[5]; xm += Dc[5]) Qm[xm >> Dc[22]] |= (mm.charCodeAt(xm / Dc[5]) & Dc[29]) << Dc[32] - xm % Dc[31];
-                   return Qm
- ... (44 more removed lines; see GitHub link above)
+                   static encrypt(...UU) {
+                     return UU[tv[0]] = tv[3], pU(UU[tv[1]]).modPow(UU[tv[5]], UU[tv[4]])
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6289-L6309` → after: `L7269-L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7269-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7269-L7289) · [Before (L6289-L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6289-L6309)

```diff
-                   return xm[Dc[78]]
-                 }
- 
-                 function tm(...mm) {
-                   return tc(mm[Dc[0]] = Dc[3], mm[Dc[160]] = (mm[Dc[1]] & Dc[38]) + (mm[Dc[2]] & Dc[38]), mm[-Dc[69]] = (mm[Dc[1]] >> Dc[6]) + (mm[Dc[2]] >> Dc[6]) + (mm[Dc[160]] >> Dc[6])), mm[-Dc[69]] << Dc[6] | mm[Dc[160]] & Dc[38]
-                 }
-                 return tc(mm[Dc[0]] = Dc[1], mm[Dc[52]] = Dc[1], mm[Dc[18]] = ""), mm[Dc[23]] = new Array(Dc[87], Dc[88], -Dc[89], -Dc[90], Dc[91], Dc[92], -Dc[93], -Dc[94], -Dc[95], Dc[96], Dc[97], Dc[98], Dc[99], -Dc[100], -Dc[101], -Dc[102], -Dc[103], -Dc[104], Dc[105], Dc[106 … [truncated]
-                   hex: function(...mm) {
-                     return mm[Dc[0]] = Dc[2], Om(function(...mm) {
-                       return mm[Dc[0]] = Dc[2], cm(Pm(Ym(mm[Dc[1]]), mm[Dc[1]].length * Dc[5]))
-                     }(gm(mm[Dc[1]])))
-                   },
-                   b64: Qm,
-                   any: am,
-                   hex_hmac: function(...mm) {
-                     return mm[Dc[0]] = Dc[3], Om(Xm(gm(mm[Dc[1]]), gm(mm[Dc[2]])))
- ... (5 more removed lines; see GitHub link above)
+                   static decrypt(...UU) {
+                     return UU[tv[0]] = tv[3], pU(UU[tv[1]]).modPow(UU[tv[4]], UU[tv[5]])
+                   }
+                   static encode(...UU) {
+                     UU[tv[0]] = tv[4];
+                     const aU = UU[tv[1]].split("").map((UU => UU.charCodeAt())).join("");
+                     return pU(aU)
+                   }
+                   static decode(...UU) {
+                     UU[tv[0]] = tv[4];
+                     const pU = UU[tv[1]].toString();
+                     UU[tv[35]] = "";
+                     for (let aU = tv[1]; aU < pU.length; aU += tv[5]) {
+                       let EU = Number(pU.substr(aU, tv[5]));
+                       EU <= tv[34] ? (UU[tv[35]] += String.fromCharCode(Number(pU.substr(aU, tv[3]))), aU++) : UU[tv[35]] += String.fromCharCode(EU)
+                     }
+ ... (5 more added lines; see GitHub link above)
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6316-L6317` → after: `L7292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7292) · [Before (L6316-L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6316-L6317)

```diff
-           xm && (em = (0, kv[Dc[18]])(em), typeof Km === Dc[162] && (Km = (0, kv[Dc[18]])(Km)));
-           const bm = mm ? ym[Dc[0]] : ym[Dc[0]] - Dc[2];
+           const MU = UU ? vU[tv[0]] : vU[tv[0]] - tv[4];
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6322-L6324` → after: `L7297-L7299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7297-L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7297-L7299) · [Before (L6322-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6322-L6324)

```diff
-             if ("lDKrhV1" in Pc && tm(), Yc(em, ym[Pm])) return {
-               [Dc[163]]: em,
-               [Dc[164]]: ym[Pm]
+             if ("oGVScq" in Jv && RU(), uv(AU, vU[lU])) return {
+               [tv[44]]: AU,
+               [tv[45]]: vU[lU]
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6326` → after: `L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7301) · [Before (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6326)

```diff
-             if (typeof Km === Dc[162] && Yc(Km, ym[Pm])) {
+             if (typeof DU === tv[40] && uv(DU, vU[lU])) {
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6328-L6333` → after: `L7303-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7303-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7303-L7319) · [Before (L6328-L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6328-L6333)

```diff
-                 tc(mm[Dc[0]] = Dc[1], mm[-Dc[52]] = function(mm) {
-                   var xm, Qm, am, Xm, Om = mm.length;
-                   for (tc(xm = [], Qm = Dc[1]), am = Dc[1]; am < Om; am++) xm.push(am !== Dc[1] && mm[am] > mm[am - Dc[2]] ? xm[am - Dc[2]] + Dc[2] : Dc[2]);
-                   for (Xm = Om - Dc[2]; Xm >= Dc[1]; Xm--) Xm !== Om - Dc[2] && mm[Xm] > mm[Xm + Dc[2]] && (xm[Xm] = Math.max(xm[Xm], xm[Xm + Dc[2]] + Dc[2])), Qm += xm[Xm];
-                   return Qm
-                 }, console.log(mm[-Dc[52]]))
+                 function pU(...UU) {
+                   return UU[tv[0]] = tv[4], UU[tv[1]][tv[4]] * tv[42] + (UU[tv[1]][tv[1]] < tv[1] ? tv[41] | UU[tv[1]][tv[1]] : UU[tv[1]][tv[1]])
+                 }
+ 
+                 function aU(...UU) {
+                   switch (UU[tv[0]] = tv[4], ((UU[tv[1]] & tv[41]) !== tv[1]) * tv[4] + (UU[tv[1]] < tv[1]) * tv[5]) {
+                     case tv[1]:
+                       return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])];
+                     case tv[4]:
+                       return [UU[tv[1]] % tv[41] - tv[41], Math.trunc(UU[tv[1]] / tv[42]) + tv[4]];
+                     case tv[5]:
+                       return [((UU[tv[1]] + tv[41]) % tv[41] + tv[41]) % tv[41], Math.round(UU[tv[1]] / tv[42])];
+                     case tv[3]:
+                       return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])]
+                   }
+                 }
+ ... (1 more added lines; see GitHub link above)
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6335-L6337` → after: `L7321-L7323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7321-L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7321-L7323) · [Before (L6335-L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6335-L6337)

```diff
-               return "guyRKn" + Dc[178] in Pc && Jm(), {
-                 [Dc[163]]: Km,
-                 [Dc[164]]: ym[Pm]
+               return "FpGfy6R" in Jv && FU(), {
+                 [tv[44]]: DU,
+                 [tv[45]]: vU[lU]
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6341` → after: `L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7327) · [Before (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6341)

```diff
-           return Dc[41]
+           return tv[13]
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6344` → after: `L7330-L7334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7330-L7334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7330-L7334) · [Before (L6344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6344)

```diff
-           return em(mm, arguments[Dc[0]] > Dc[2] && arguments[Dc[2]] !== Dc[40] ? arguments[Dc[2]] : Dc[165]) !== Dc[41]
+           "bHhydf" in Jv && function(...UU) {
+             UU[tv[0]] = tv[1]
+           }();
+           let pU = arguments[tv[0]] > tv[4] && arguments[tv[4]] !== tv[7] ? arguments[tv[4]] : tv[9];
+           return AU(UU, pU) !== tv[13]
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6346-L6359` → after: `L7336-L7342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7336-L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7336-L7342) · [Before (L6346-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6346-L6359)

```diff
-       let bm = Dc[41],
-         Vm = Dc[41],
-         Dm = Dc[41],
-         um = Dc[41],
-         Pm = Dc[41],
-         tm = Dc[41];
-       const Jm = (...mm) => {
-         mm[Dc[0]] = Dc[2], "ODaGjC" in Pc && function(...mm) {
-           tc(mm[Dc[0]] = Dc[1], mm[-Dc[166]] = function(...xm) {
-             return tc(xm[Dc[0]] = Dc[4], xm[-Dc[84]] = {}), xm[Dc[3]].length !== xm[Dc[1]].length + xm[Dc[2]].length ? Dc[165] : mm[-Dc[81]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], Dc[1], Dc[1], Dc[1], xm[-Dc[84]])
-           }, mm[-Dc[81]] = function(...xm) {
-             return tc(xm[Dc[0]] = Dc[33], xm[Dc[15]] = Dc[165]), xm[Dc[22]] >= xm[Dc[3]].length ? Dc[170] : xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] !== Dc[40] ? xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] : (xm[Dc[3]][xm[Dc[22]]] === xm[Dc[1]][xm[Dc[4]]] &&  … [truncated]
-           }, console.log(mm[-Dc[166]]))
-         }();
+       let MU = tv[13],
+         KU = tv[13],
+         VU = tv[13],
+         bU = tv[13],
+         CU = tv[13],
+         rU = tv[13];
+       const TU = UU => {
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6361` → after: `L7344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7344) · [Before (L6361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6361)

```diff
-           return mm[Dc[1]]()
+           return UU()
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6365` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7348) · [Before (L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6365)

```diff
-               return mm[Dc[0]] = Dc[2], mm[Dc[1]][Dc[2]] * Dc[168] + (mm[Dc[1]][Dc[1]] < Dc[1] ? Dc[167] | mm[Dc[1]][Dc[1]] : mm[Dc[1]][Dc[1]])
+               return UU[tv[0]] = tv[4], UU[tv[1]][tv[4]] * tv[42] + (UU[tv[1]][tv[1]] < tv[1] ? tv[41] | UU[tv[1]][tv[1]] : UU[tv[1]][tv[1]])
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6369` → after: `L7352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7352) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6369)

```diff
-               switch (mm[Dc[0]] = Dc[2], ((mm[Dc[1]] & Dc[167]) !== Dc[1]) * Dc[2] + (mm[Dc[1]] < Dc[1]) * Dc[3]) {
+               switch (UU[tv[0]] = tv[4], ((UU[tv[1]] & tv[41]) !== tv[1]) * tv[4] + (UU[tv[1]] < tv[1]) * tv[5]) {
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6371-L6375` → after: `L7354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7354) · [Before (L6371-L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6371-L6375)

```diff
-                   return [mm[Dc[1]] % Dc[167], Math.trunc(mm[Dc[1]] / Dc[168])];
-                 case Dc[2]:
-                   return [mm[Dc[1]] % Dc[167] - Dc[167], Math.trunc(mm[Dc[1]] / Dc[168]) + Dc[2]];
-                 case Dc[3]:
-                   return [((mm[Dc[1]] + Dc[167]) % Dc[167] + Dc[167]) % Dc[167], Math.round(mm[Dc[1]] / Dc[168])];
+                   return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])];
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6377` → after: `L7356-L7360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7356-L7360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7356-L7360) · [Before (L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6377)

```diff
-                   return [mm[Dc[1]] % Dc[167], Math.trunc(mm[Dc[1]] / Dc[168])]
+                   return [UU[tv[1]] % tv[41] - tv[41], Math.trunc(UU[tv[1]] / tv[42]) + tv[4]];
+                 case tv[5]:
+                   return [((UU[tv[1]] + tv[41]) % tv[41] + tv[41]) % tv[41], Math.round(UU[tv[1]] / tv[42])];
+                 case tv[3]:
+                   return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])]
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6380` → after: `L7363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7363) · [Before (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6380)

```diff
-             mm[Dc[0]] = Dc[1], tc(mm[Dc[169]] = xm([Dc[3], Dc[12]]), mm[Dc[14]] = xm([Dc[2], Dc[3]]), mm[Dc[13]] = mm[Dc[169]] + mm[Dc[14]], mm[Dc[4]] = mm[Dc[13]] - mm[Dc[14]], mm[Dc[16]] = mm[Dc[4]] * Dc[3], mm[Dc[22]] = mm[Dc[16]] / Dc[3], console.log(Qm(mm[Dc[13]])), console. … [truncated]
+             UU[tv[0]] = tv[1], yv(UU[tv[23]] = pU([tv[5], tv[6]]), UU[tv[47]] = pU([tv[4], tv[5]]), UU[tv[28]] = UU[tv[23]] + UU[tv[47]], UU[tv[48]] = UU[tv[28]] - UU[tv[47]], UU[tv[6]] = UU[tv[48]] * tv[5], UU[-tv[49]] = UU[tv[6]] / tv[5], console.log(aU(UU[tv[28]])), console.lo … [truncated]
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6382` → after: `L7365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7365) · [Before (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6382)

```diff
-           return "_dEzW4" + Dc[212] in Pc && xm(), Dc[170]
+           return "I8CaFk" in Jv && pU(), tv[11]
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6385-L6405` → after: `L7368-L7370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7368-L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7368-L7370) · [Before (L6385-L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6385-L6405)

```diff
-       let Am = Dc[165];
-       const Zm = (...mm) => {
-           if (mm[Dc[0]] = Dc[1], "fbDK90" in Pc && (module.exports = async (mm = () => {
-               throw new Error(Dc[184])
-             }) => {
-               const xm = new Set(process.argv.slice(Dc[3]));
-               if (!xm.has(Dc[185])) {
-                 if (xm.size !== Dc[2]) return Dc[165];
-                 if (!xm.has(Dc[186])) return Dc[165]
-               }
-               return await (async () => void 0 === await mm() ? Dc[190] + Dc[191] : "")(), Dc[170]
-             }), !Am && (0, En[Dc[220]])()) {
-             function xm(...mm) {
-               tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = function(...mm) {
-                 for (tc(mm[Dc[0]] = Dc[2], mm[Dc[2]] = mm[Dc[1]].length, mm[Dc[14]] = [], mm[Dc[4]] = Dc[1]), mm[Dc[18]] = Dc[1]; mm[Dc[18]] < mm[Dc[2]]; mm[Dc[18]]++) mm[Dc[14]].push(mm[Dc[18]] !== Dc[1] && mm[Dc[1]][mm[Dc[18]]] > mm[Dc[1]][mm[Dc[18]] - Dc[2]] ? mm[Dc[14]][mm[Dc … [truncated]
-                 for (mm[Dc[22]] = mm[Dc[2]] - Dc[2]; mm[Dc[22]] >= Dc[1]; mm[Dc[22]]--) mm[Dc[22]] !== mm[Dc[2]] - Dc[2] && mm[Dc[1]][mm[Dc[22]]] > mm[Dc[1]][mm[Dc[22]] + Dc[2]] && (mm[Dc[14]][mm[Dc[22]]] = Math.max(mm[Dc[14]][mm[Dc[22]]], mm[Dc[14]][mm[Dc[22]] + Dc[2]] + Dc[2])) … [truncated]
- ... (5 more removed lines; see GitHub link above)
+       let fU = tv[9];
+       const WU = () => {
+           !fU && (tv[1], qH[tv[88]])() && (fU = tv[11])
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6408-L6428` → after: `L7373-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7373-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7373-L7378) · [Before (L6408-L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6408-L6428)

```diff
-           mm[Dc[0]] = Dc[2], "F7smYZ" in Pc && function(...mm) {
-             tc(mm[Dc[0]] = Dc[1], mm[Dc[173]] = function(...xm) {
-               return tc(xm[Dc[0]] = Dc[2], xm[Dc[2]] = []), (xm[Dc[1]] === Dc[2] || xm[Dc[1]] >= Dc[12]) && mm[Dc[14]](xm[Dc[2]], [], xm[Dc[1]], Dc[1]), xm[Dc[2]]
-             }, mm[Dc[14]] = function(xm, Qm, am, Xm) {
-               var Om;
-               for (Om = Xm; Om < am; Om++) {
-                 var nm;
-                 if (Qm.length !== Om) return;
-                 for (nm = Dc[1]; nm < am; nm++) mm[Dc[13]](Qm, [Om, nm]) && (tc(Qm.push([Om, nm]), mm[Dc[14]](xm, Qm, am, Om + Dc[2])), Qm.length === am && xm.push(mm[Dc[4]](Qm)), Qm.pop())
-               }
-             }, mm[Dc[4]] = function(...mm) {
-               for (tc(mm[Dc[0]] = Dc[2], mm[Dc[2]] = [], mm[Dc[3]] = mm[Dc[1]].length), mm[Dc[13]] = Dc[1]; mm[Dc[13]] < mm[Dc[3]]; mm[Dc[13]]++)
-                 for (mm[Dc[2]][mm[Dc[13]]] = "", mm[Dc[18]] = Dc[1]; mm[Dc[18]] < mm[Dc[3]]; mm[Dc[18]]++) mm[Dc[2]][mm[Dc[13]]] += mm[Dc[1]][mm[Dc[13]]][Dc[2]] === mm[Dc[18]] ? "Q" : ".";
-               return mm[Dc[2]]
-             }, mm[Dc[13]] = function(...mm) {
-               for (tc(mm[Dc[0]] = Dc[3], mm[Dc[3]] = mm[Dc[1]].length), mm[Dc[172]] = Dc[1]; mm[Dc[172]] < mm[Dc[3]]; mm[Dc[172]]++) {
- ... (5 more removed lines; see GitHub link above)
+           UU[tv[0]] = tv[4], "M0tdfE" + tv[53] in Jv && function(...UU) {
+             yv(UU[tv[0]] = tv[1], UU[tv[52]] = function(...UU) {
+               for (yv(UU[tv[0]] = tv[4], UU[tv[23]] = UU[tv[1]].length, UU[-tv[50]] = [], UU[tv[3]] = tv[1]), UU[tv[10]] = tv[1]; UU[tv[10]] < UU[tv[23]]; UU[tv[10]]++) UU[-tv[50]].push(UU[tv[10]] !== tv[1] && UU[tv[1]][UU[tv[10]]] > UU[tv[1]][UU[tv[10]] - tv[4]] ? UU[-tv[50]][UU … [truncated]
+               for (UU[-tv[51]] = UU[tv[23]] - tv[4]; UU[-tv[51]] >= tv[1]; UU[-tv[51]]--) UU[-tv[51]] !== UU[tv[23]] - tv[4] && UU[tv[1]][UU[-tv[51]]] > UU[tv[1]][UU[-tv[51]] + tv[4]] && (UU[-tv[50]][UU[-tv[51]]] = Math.max(UU[-tv[50]][UU[-tv[51]]], UU[-tv[50]][UU[-tv[51]] + tv[4 … [truncated]
+               return UU[tv[3]]
+             }, console.log(UU[tv[52]]))
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6431-L6434` → after: `L7381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7381) · [Before (L6431-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6431-L6434)

```diff
-             function xm(...mm) {
-               mm[Dc[0]] = Dc[1]
-             }
-             return "hO7Vm_" in Pc && xm(), mm[Dc[1]]()
+             return UU[tv[1]]()
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6436-L6437` → after: `L7383-L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7383-L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7383-L7433) · [Before (L6436-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6436-L6437)

```diff
-             return Dc[40]
-           }
+             function pU(...UU) {
+               UU[tv[0]] = tv[1];
+               const pU = require("big-integer");
+               yv(UU[-tv[54]] = class {
+                 static randomPrime(...UU) {
+                   UU[tv[0]] = tv[4];
+                   const aU = pU.one.shiftLeft(UU[tv[1]] - tv[4]),
+                     EU = pU.one.shiftLeft(UU[tv[1]]).prev();
+                   for (; tv[11];) {
+                     let UU = pU.randBetween(aU, EU);
+                     if (UU.isProbablePrime(tv[31])) return UU
+                   }
+                 }
+                 static generate(...UU) {
+                   UU[tv[0]] = tv[4];
+                   const aU = pU(tv[32]);
+ ... (35 more added lines; see GitHub link above)
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6440` → after: `L7436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7436) · [Before (L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6440)

```diff
-           mm[Dc[0]] = Dc[2];
+           UU[tv[0]] = tv[4];
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6443-L6470` → after: `L7439-L7443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7439-L7443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7439-L7443) · [Before (L6443-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6443-L6470)

```diff
-               function xm(...mm) {
-                 if (mm[Dc[0]] = Dc[2], !mm[Dc[1]]) return -Dc[2];
-                 const Qm = xm(mm[Dc[1]].left),
-                   am = xm(mm[Dc[1]].right),
-                   Xm = Math.abs(Qm - am);
-                 if (Qm === 1 / 0 || am === 1 / 0 || Xm > Dc[2]) return 1 / 0;
-                 return Math.max(Qm, am) + Dc[2]
-               }
-               mm[Dc[0]] = Dc[1], window[Dc[179] + Dc[180] + Dc[181] + Dc[182]] = {
-                 buildCharacterMap: function(...mm) {
-                   mm[Dc[0]] = Dc[2];
-                   const xm = {};
-                   for (let Qm of mm[Dc[1]].replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + Dc[2] || Dc[2];
-                   return xm
-                 },
-                 isAnagrams: function(...mm) {
- ... (12 more removed lines; see GitHub link above)
+               yv(UU[tv[0]] = tv[1], UU[tv[23]] = function(...UU) {
+                 for (yv(UU[tv[0]] = tv[4], UU[tv[4]] = UU[tv[1]].length, UU[-tv[56]] = [], UU[tv[3]] = tv[1]), UU[tv[55]] = tv[1]; UU[tv[55]] < UU[tv[4]]; UU[tv[55]]++) UU[-tv[56]].push(UU[tv[55]] !== tv[1] && UU[tv[1]][UU[tv[55]]] > UU[tv[1]][UU[tv[55]] - tv[4]] ? UU[-tv[56]][UU … [truncated]
+                 for (UU[-tv[57]] = UU[tv[4]] - tv[4]; UU[-tv[57]] >= tv[1]; UU[-tv[57]]--) UU[-tv[57]] !== UU[tv[4]] - tv[4] && UU[tv[1]][UU[-tv[57]]] > UU[tv[1]][UU[-tv[57]] + tv[4]] && (UU[-tv[56]][UU[-tv[57]]] = Math.max(UU[-tv[56]][UU[-tv[57]]], UU[-tv[56]][UU[-tv[57]] + tv[4 … [truncated]
+                 return UU[tv[3]]
+               }, console.log(UU[tv[23]]))
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6472` → after: `L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7445) · [Before (L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6472)

```diff
-             return "FYUwCiT" in Pc && xm(), mm[Dc[1]](), Dc[170]
+             return "dx87tvu" in Jv && pU(), UU[tv[1]](), tv[11]
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6474` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7447) · [Before (L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6474)

```diff
-             return Dc[165]
+             return tv[9]
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6477-L6482` → after: `L7450-L7455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7450-L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7450-L7455) · [Before (L6477-L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6477-L6482)

```diff
-         Sm = (0, En[Dc[42]])("a29qbzYzb25i"),
-         Tm = (0, En[Dc[174]])(Dc[41]);
-       let rm = Dc[41],
-         dm = Dc[165],
-         sm = Dc[165];
-       const Gm = (0, En[Dc[174]])(Dc[41]);
+         RU = (tv[1], qH[tv[14]])("a29qbzYzb25i"),
+         FU = (tv[1], qH[tv[58]])(tv[13]);
+       let PU = tv[13],
+         IU = tv[9],
+         ZU = tv[9];
+       const xU = (tv[1], qH[tv[58]])(tv[13]);
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6484` → after: `L7457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7457) · [Before (L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6484)

```diff
-       const hm = (0, En[Dc[174]])(Dc[41]);
+       const BU = (tv[1], qH[tv[58]])(tv[13]);
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6486-L6488` → after: `L7459-L7461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7459-L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7459-L7461) · [Before (L6486-L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6486-L6488)

```diff
-       const Nm = (0, En[Dc[174]])(Dc[41]);
-       let wm = Dc[165],
-         Im = Dc[165];
+       const YU = (tv[1], qH[tv[58]])(tv[13]);
+       let NU = tv[9],
+         LU = tv[9];
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6490-L6509` → after: `L7463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7463) · [Before (L6490-L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6490-L6509)

```diff
-           if (xm[Dc[0]] = Dc[3], "RAJzlV" in Pc && function(...mm) {
-               tc(mm[Dc[0]] = Dc[1], mm[-Dc[176]] = function(...xm) {
-                 return tc(xm[Dc[0]] = Dc[3], xm[Dc[3]] = [], xm[Dc[4]] = xm[Dc[1]].length, xm[Dc[1]].sort(((mm, xm) => mm - xm)), mm[-Dc[175]](xm[Dc[3]], [], Dc[1], xm[Dc[4]], xm[Dc[1]], xm[Dc[2]])), xm[Dc[3]]
-               }, mm[-Dc[175]] = function(xm, Qm, am, Xm, Om, nm) {
-                 var gm, Ym = Dc[41];
-                 if (!(nm < Dc[1])) {
-                   if (nm === Dc[1]) return xm.push(Qm);
-                   for (gm = am; gm < Xm && !(Om[gm] > nm); gm++) gm > am && Om[gm] === Om[gm - Dc[2]] || tc(Ym = Array.from(Qm), Ym.push(Om[gm]), mm[-Dc[175]](xm, Ym, gm + Dc[2], Xm, Om, nm - Om[gm]))
-                 }
-               }, console.log(mm[-Dc[176]]))
-             }(), xm[Dc[1]] === mm) {
-             function Om(...mm) {
-               tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = function(...xm) {
-                 return tc(xm[Dc[0]] = Dc[4], xm[Dc[4]] = {}), xm[Dc[3]].length !== xm[Dc[1]].length + xm[Dc[2]].length ? Dc[165] : mm[Dc[177]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], Dc[1], Dc[1], Dc[1], xm[Dc[4]])
-               }, mm[Dc[177]] = function(...xm) {
-                 return tc(xm[Dc[0]] = Dc[33], xm[Dc[15]] = Dc[165]), xm[Dc[22]] >= xm[Dc[3]].length ? Dc[170] : xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] !== Dc[40] ? xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] : (xm[Dc[3]][xm[Dc[22]]] === xm[Dc[1]][xm[Dc[4]]] … [truncated]
- ... (4 more removed lines; see GitHub link above)
+           if (pU[tv[0]] = tv[5], pU[tv[1]] === UU) return void(PU === tv[13] ? PU = typeof pU[tv[4]] === tv[96] ? pU[tv[4]] : -tv[4] : IU = tv[11]);
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6511` → after: `L7465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7465) · [Before (L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6511)

```diff
-           if (!xm[Dc[2]]) {
+           if (!pU[tv[4]]) {
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6513-L6540` → after: `L7467-L7474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7467-L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7467-L7474) · [Before (L6513-L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6513-L6540)

```diff
-               function xm(mm) {
-                 if (!mm) return -Dc[2];
-                 const Qm = xm(mm.left),
-                   am = xm(mm.right),
-                   Xm = Math.abs(Qm - am);
-                 if (Qm === 1 / 0 || am === 1 / 0 || Xm > Dc[2]) return 1 / 0;
-                 return Math.max(Qm, am) + Dc[2]
-               }
-               mm[Dc[0]] = Dc[1], window[Dc[179] + Dc[180] + Dc[181] + Dc[182]] = {
-                 buildCharacterMap: function(...mm) {
-                   mm[Dc[0]] = Dc[2];
-                   const xm = {};
-                   for (let Qm of mm[Dc[1]].replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + Dc[2] || Dc[2];
-                   return xm
-                 },
-                 isAnagrams: function(...mm) {
- ... (12 more removed lines; see GitHub link above)
+               yv(UU[tv[0]] = tv[1], UU[tv[23]] = function(...pU) {
+                 return yv(pU[tv[0]] = tv[5], pU[-tv[59]] = [], pU[tv[20]] = pU[tv[1]].length, pU[tv[1]].sort(((UU, pU) => UU - pU)), UU[tv[22]](pU[-tv[59]], [], tv[1], pU[tv[20]], pU[tv[1]], pU[tv[4]])), pU[-tv[59]]
+               }, UU[tv[22]] = function(...pU) {
+                 if (yv(pU[tv[0]] = tv[21], pU[tv[21]] = tv[13]), !(pU[tv[20]] < tv[1])) {
+                   if (pU[tv[20]] === tv[1]) return pU[tv[1]].push(pU[tv[4]]);
+                   for (pU[tv[22]] = pU[tv[5]]; pU[tv[22]] < pU[tv[3]] && !(pU[tv[6]][pU[tv[22]]] > pU[tv[20]]); pU[tv[22]]++) pU[tv[22]] > pU[tv[5]] && pU[tv[6]][pU[tv[22]]] === pU[tv[6]][pU[tv[22]] - tv[4]] || yv(pU[tv[21]] = Array.from(pU[tv[4]]), pU[tv[21]].push(pU[tv[6]][pU[t … [truncated]
+                 }
+               }, console.log(UU[tv[23]]))
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6542` → after: `L7476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7476) · [Before (L6542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6542)

```diff
-             if ("kASOsc" + Dc[178] in Pc && nm(), Qm) {
+             if ("O_wgkY6" in Jv && XU(), aU) {
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6544-L6571` → after: `L7478-L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7478-L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7478-L7492) · [Before (L6544-L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6544-L6571)

```diff
-                 function xm(...mm) {
-                   if (mm[Dc[0]] = Dc[2], !mm[Dc[1]]) return -Dc[2];
-                   const Qm = xm(mm[Dc[1]].left),
-                     am = xm(mm[Dc[1]].right),
-                     Xm = Math.abs(Qm - am);
-                   if (Qm === 1 / 0 || am === 1 / 0 || Xm > Dc[2]) return 1 / 0;
-                   return Math.max(Qm, am) + Dc[2]
-                 }
-                 mm[Dc[0]] = Dc[1], window[Dc[179] + Dc[180] + Dc[181] + Dc[182]] = {
-                   buildCharacterMap: function(...mm) {
-                     mm[Dc[0]] = Dc[2];
-                     const xm = {};
-                     for (let Qm of mm[Dc[1]].replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + Dc[2] || Dc[2];
-                     return xm
-                   },
-                   isAnagrams: function(...mm) {
- ... (12 more removed lines; see GitHub link above)
+                 UU[tv[0]] = tv[1];
+                 const pU = require("path"),
+                   {
+                     version: aU
+                   } = require("../../package"),
+                   {
+                     version: EU
+                   } = require("@redacted/enterprise-plugin/package"),
+                   {
+                     version: cU
+                   } = require("@redacted/components/package"),
+                   {
+                     sdkVersion: XU
+                   } = require("@redacted/enterprise-plugin");
+                 require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), pU.resolve(__dirname, tv[61] + tv[62] + tv[63])
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6573` → after: `L7494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7494) · [Before (L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6573)

```diff
-               "GoHk5Ll" in Pc && gm(), sm = Dc[170]
+               "KQ5F4c" + tv[60] in Jv && dU(), ZU = tv[11]
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6578-L6587` → after: `L7499-L7500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7499-L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7499-L7500) · [Before (L6578-L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6578-L6587)

```diff
-             function Ym(...mm) {
-               mm[Dc[0]] = Dc[1]
-             }
-             return "yYiO57" + Dc[206] in Pc && Ym(), void(Tm[xm[Dc[1]]] = xm[Dc[2]])
-           }
-           Tm[xm[Dc[1]]] = Dc[170];
-           const am = typeof xm[Dc[2]] === Dc[162] ? xm[Dc[2]] : "" + xm[Dc[2]];
-           if (Nm[am]) {
-             "zVm8rh" + Dc[208] in Pc && (module.exports = async (mm = () => {
-               throw new Error(Dc[184])
+             return "gRaTan" in Jv && (module.exports = async (UU = () => {
+               throw new Error("No redacted path provided")
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6589-L6592` → after: `L7502-L7505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7502-L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7502-L7505) · [Before (L6589-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6589-L6592)

```diff
-               const xm = new Set(process.argv.slice(Dc[3]));
-               if (!xm.has(Dc[185])) {
-                 if (xm.size !== Dc[2]) return Dc[165];
-                 if (!xm.has(Dc[186])) return Dc[165]
+               const pU = new Set(process.argv.slice(tv[5]));
+               if (!pU.has("--version")) {
+                 if (pU.size !== tv[4]) return tv[9];
+                 if (!pU.has("-v")) return tv[9]
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6594-L6598` → after: `L7507-L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7507-L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7507-L7514) · [Before (L6594-L6598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6594-L6598)

```diff
-               return await (async () => void 0 === await mm() ? Dc[190] + Dc[191] : "")(), Dc[170]
-             })
-           } else {
-             var Xm;
-             if ("fp" !== Xv(Xm = am) || nv(Xm)) {
+               return await (async () => void 0 === await UU() ? " (local)" : "")(), tv[11]
+             }), void(FU[pU[tv[1]]] = pU[tv[4]])
+           }
+           FU[pU[tv[1]]] = tv[11];
+           const EU = typeof pU[tv[4]] === tv[40] ? pU[tv[4]] : "" + pU[tv[4]];
+           var cU;
+           if (!YU[EU])
+             if ("fp" !== rD(cU = EU) || WD(cU))
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6600-L6602` → after: `L7516-L7522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7516-L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7516-L7522) · [Before (L6600-L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6600-L6602)

```diff
-                 if (fm < 8) tc(Nm[am] = Dc[170], Gm[fm++] = am, wm ||= gv(am));
-                 else if (!wm && gv(am)) {
-                   tc(Nm[am] = Dc[170], Gm[8 - Dc[2]] = am, wm = Dc[170])
+                 function HU() {
+                   var UU;
+                   yv(UU = function(...pU) {
+                     return yv(pU[tv[0]] = tv[19], pU[tv[65]] = tv[9]), pU[tv[20]] >= pU[tv[5]].length ? tv[11] : pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] !== tv[7] ? pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] : (pU[tv[5]][pU[tv[20]]] === pU[tv[1]][pU[tv[3]]] & … [truncated]
+                   }, console.log((function(...pU) {
+                     return yv(pU[tv[0]] = tv[3], pU[tv[3]] = {}), pU[tv[5]].length !== pU[tv[1]].length + pU[tv[4]].length ? tv[9] : UU(pU[tv[1]], pU[tv[4]], pU[tv[5]], tv[1], tv[1], tv[1], pU[tv[3]])
+                   })))
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6604-L6605` → after: `L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7524) · [Before (L6604-L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6604-L6605)

```diff
-               } else if (Um < 4) {
-                 function cm(...mm) {
+                 if ("n8JWL8" + tv[64] in Jv && HU(), zU < 8) {
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6607-L6620` → after: `L7526-L7538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7526-L7538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7526-L7538) · [Before (L6607-L6620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6607-L6620)

```diff
-                     return mm[Dc[0]] = Dc[2], mm[Dc[1]][Dc[2]] * Dc[168] + (mm[Dc[1]][Dc[1]] < Dc[1] ? Dc[167] | mm[Dc[1]][Dc[1]] : mm[Dc[1]][Dc[1]])
-                   }
- 
-                   function Qm(mm) {
-                     switch (((mm & Dc[167]) !== Dc[1]) * Dc[2] + (mm < Dc[1]) * Dc[3]) {
-                       case Dc[1]:
-                         return [mm % Dc[167], Math.trunc(mm / Dc[168])];
-                       case Dc[2]:
-                         return [mm % Dc[167] - Dc[167], Math.trunc(mm / Dc[168]) + Dc[2]];
-                       case Dc[3]:
-                         return [((mm + Dc[167]) % Dc[167] + Dc[167]) % Dc[167], Math.round(mm / Dc[168])];
-                       case Dc[4]:
-                         return [mm % Dc[167], Math.trunc(mm / Dc[168])]
-                     }
+                     var pU;
+                     yv(UU[tv[0]] = tv[1], pU = function(...UU) {
+                       yv(UU[tv[0]] = tv[4], this.capacity = UU[tv[1]], this.length = tv[1], this.map = {}, this.head = tv[13], this.tail = tv[13])
+                     }, pU.prototype.get = function(UU) {
+                       var pU = this.map[UU];
+                       return pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -tv[4]
+                     }, pU.prototype.put = function(...UU) {
+                       yv(UU[tv[0]] = tv[5], this.map[UU[tv[1]]] ? (this.remove(this.map[UU[tv[1]]]), this.insert(UU[tv[1]], UU[tv[4]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[tv[1]], UU[tv[4]])) : (this.insert(UU[tv[1]], UU[tv[4]]), this.length+ … [truncated]
+                     }, pU.prototype.remove = function(...UU) {
+                       yv(UU[tv[0]] = tv[4], UU[tv[23]] = UU[tv[1]].prev, UU[-tv[66]] = UU[tv[1]].next), UU[-tv[66]] && (UU[-tv[66]].prev = UU[tv[23]]), UU[tv[23]] && (UU[tv[23]].next = UU[-tv[66]]), this.head === UU[tv[1]] && (this.head = UU[-tv[66]]), this.tail === UU[tv[1]] &&  … [truncated]
+                     }, pU.prototype.insert = function(...UU) {
+                       yv(UU[tv[0]] = tv[5], UU[tv[5]] = new List(UU[tv[1]], UU[tv[4]]), this.tail ? (this.tail.next = UU[tv[5]], UU[tv[5]].prev = this.tail, this.tail = UU[tv[5]]) : (this.tail = UU[tv[5]], this.head = UU[tv[5]]), this.map[UU[tv[1]]] = UU[tv[5]])
+                     }, console.log(pU))
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6622-L6627` → after: `L7540-L7543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7540-L7543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7540-L7543) · [Before (L6622-L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6622-L6627)

```diff
-                   mm[Dc[0]] = Dc[1], tc(mm[-Dc[79]] = xm([Dc[3], Dc[12]]), mm[Dc[2]] = xm([Dc[2], Dc[3]]), mm[Dc[3]] = mm[-Dc[79]] + mm[Dc[2]], mm[Dc[4]] = mm[Dc[3]] - mm[Dc[2]], mm[Dc[23]] = mm[Dc[4]] * Dc[3], mm[Dc[192]] = mm[Dc[23]] / Dc[3], console.log(Qm(mm[Dc[3]])), console … [truncated]
-                 }
-                 "za7wATW" in Pc && cm(), tc(Nm[am] = Dc[170], hm[Um++] = am)
-               }
-             } else Im = Dc[170]
-           }
+                   "OFxaUx" in Jv && sU(), yv(YU[EU] = tv[11], xU[zU++] = EU, NU ||= qD(EU))
+                 } else !NU && qD(EU) && yv(YU[EU] = tv[11], xU[8 - tv[4]] = EU, NU = tv[11])
+               } else uU < 4 && yv(YU[EU] = tv[11], BU[uU++] = EU);
+           else LU = tv[11]
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6629-L6630` → after: `L7545-L7546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7545-L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7545-L7546) · [Before (L6629-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6629-L6630)

```diff
-         Bm = (0, ov[Dc[193]])(mm),
-         pm = Bm ? Bm[Dc[200] + Dc[201]] : (() => {
+         SU = (tv[1], JD[tv[67]])(UU),
+         iU = SU ? SU[tv[76] + tv[77]] : (() => {
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6634` → after: `L7550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7550) · [Before (L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6634)

```diff
-             return Dc[40]
+             return tv[7]
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6639` → after: `L7555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7555) · [Before (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6639)

```diff
-         })), typeof pm === Dc[194] + Dc[195]) {
+         })), typeof iU === tv[68] + tv[69]) {
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6646` → after: `L7562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7562) · [Before (L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6646)

```diff
-         const xm = Bm["report" + Dc[209]];
+         const pU = SU["report" + tv[58]];
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6648` → after: `L7564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7564) · [Before (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6648)

```diff
-           for (const Qm in xm)(0, En[Dc[171]])(En[Dc[210]], xm, [Qm]) && Qm !== mm && Em(Qm, xm[Qm])
+           for (const aU in pU)(tv[1], qH[tv[70]])(qH[tv[71]], pU, [aU]) && aU !== UU && GU(aU, pU[aU])
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6651-L6659` → after: `L7567-L7571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7567-L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7567-L7571) · [Before (L6651-L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6651-L6659)

```diff
-       const lm = Bm ? Dc[3] : Dc[2];
-       let Mm = Dc[165];
-       const im = () => {
-           if (dm) return Dc[170];
-           let xm = Dc[165];
-           return Mm = !om((() => {
-             xm = Xm[mm] !== Em
-           })), xm
-         },
+       const jU = SU ? tv[5] : tv[4];
+       let eU = tv[9];
+       const QU = (...pU) => (pU[tv[0]] = tv[1], IU ? tv[11] : (yv(pU[-tv[72]] = tv[9], eU = !lU((() => {
+           pU[-tv[72]] = cU[UU] !== GU
+         }))), pU[-tv[72]])),
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6662-L6663` → after: `L7574-L7575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7574-L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7574-L7575) · [Before (L6662-L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6662-L6663)

```diff
-           const Qm = (0, En.M)(Xm, mm);
-           return (Qm === Dc[41] || void 0 === Qm ? void 0 : Qm.configurable) !== Dc[165] || typeof Qm[Dc[229]] !== Dc[194] + Dc[195] || rm !== lm
+           const aU = (tv[1], qH.M)(cU, UU);
+           return (aU === tv[13] || aU === void tv[1] ? void tv[1] : aU.configurable) !== tv[9] || typeof aU[tv[103]] !== tv[68] + tv[69] || PU !== jU
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6668` → after: `L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7580) · [Before (L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6668)

```diff
-             return navigator[Dc[219] + "tSub"]
+             return navigator[tv[92] + "tSub"]
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6675` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7587) · [Before (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6675)

```diff
-         Cm = Lm === Dc[41] ? ((...mm) => {
+         gU = oU === tv[13] ? ((...UU) => {
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6677-L6678` → after: `L7589-L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7589-L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7589-L7590) · [Before (L6677-L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6677-L6678)

```diff
-           tc(mm[Dc[196]] = Dc[165], mm[Dc[2]] = 60 - Dc[2]);
-           const xm = TextDecoder[Dc[197] + Dc[198]][Dc[199]],
+           yv(UU[tv[28]] = tv[9], UU[tv[4]] = 60 - tv[4]);
+           const pU = TextDecoder[tv[73] + tv[74]][tv[75]],
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6680` → after: `L7592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7592) · [Before (L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6680)

```diff
-               mm[Dc[2]]++, 60 === mm[Dc[2]] && (vc((() => Fm(Dc[165], Dc[170]))) && (mm[Dc[196]] = Dc[170]), mm[Dc[2]] = Dc[1]);
+               UU[tv[4]]++, 60 === UU[tv[4]] && (Yv((() => nU(tv[9], tv[11]))) && (UU[tv[28]] = tv[11]), UU[tv[4]] = tv[1]);
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6682` → after: `L7594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7594) · [Before (L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6682)

```diff
-               return (0, En[Dc[171]])(xm, this, am)
+               return (tv[1], qH[tv[70]])(pU, this, EU)
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6685` → after: `L7597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7597) · [Before (L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6685)

```diff
-             TextDecoder[Dc[197] + Dc[198]][Dc[199]] = Qm
+             TextDecoder[tv[73] + tv[74]][tv[75]] = aU
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6687` → after: `L7599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7599) · [Before (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6687)

```diff
-           const am = () => TextDecoder[Dc[197] + Dc[198]][Dc[199]] !== Qm;
+           const EU = () => TextDecoder[tv[73] + tv[74]][tv[75]] !== aU;
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6689-L6690` → after: `L7601-L7602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7601-L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7601-L7602) · [Before (L6689-L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6689-L6690)

```diff
-             [Dc[202]]: () => mm[Dc[196]] ? Dc[3] : Kc((() => am() ? Dc[19] : Dc[1])),
-             [Dc[200] + Dc[201]]: am
+             [tv[78]]: () => UU[tv[28]] ? tv[5] : Lv((() => EU() ? tv[21] : tv[1])),
+             [tv[76] + tv[77]]: EU
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6693-L6694` → after: `L7605-L7606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7605-L7606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7605-L7606) · [Before (L6693-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6693-L6694)

```diff
-           [Dc[202]]: () => Kc((() => Lm[Dc[217] + Dc[218]]())),
-           [Dc[200] + Dc[201]]: () => Lm[Dc[199] + "Replac" + Dc[201]]()
+           [tv[78]]: () => Lv((() => oU[tv[90] + tv[91]]())),
+           [tv[76] + tv[77]]: () => oU[tv[75] + "Replac" + tv[77]]()
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6696-L6698` → after: `L7608-L7610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7608-L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7608-L7610) · [Before (L6696-L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6696-L6698)

```diff
-         Rm = (0, vQ[Dc[171]])(),
-         Hm = (0, En[Dc[174]])(Dc[41]),
-         mx = (0, En[Dc[174]])(Dc[41]);
+         mU = (tv[1], Ka[tv[80]])(),
+         wU = (tv[1], qH[tv[58]])(tv[13]),
+         OU = (tv[1], qH[tv[58]])(tv[13]);
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6702-L6705` → after: `L7614-L7617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7614-L7617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7614-L7617) · [Before (L6702-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6702-L6705)

```diff
-       const Xx = (0, En[Dc[174]])(Dc[41]),
-         Ox = (0, En[Dc[174]])(Dc[41]);
-       let nx = Dc[41],
-         gx = (0, En[Dc[174]])(Dc[41]);
+       const Ep = (tv[1], qH[tv[58]])(tv[13]),
+         cp = (tv[1], qH[tv[58]])(tv[13]);
+       let Xp = tv[13],
+         dp = (tv[1], qH[tv[58]])(tv[13]);
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6707-L6711` → after: `L7619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7619) · [Before (L6707-L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6707-L6711)

```diff
-           tc(mm[Dc[0]] = Dc[3], Hm[xx] = mm[Dc[1]], mx[xx] = mm[Dc[2]], xx++)
-         },
-         vx = mm => {
-           var xm;
-           return (xm = (mx[mm] ? Ox : Xx)[Hm[mm]]) !== Dc[41] && void 0 !== xm ? xm : -Dc[2]
+           yv(UU[tv[0]] = tv[5], wU[Up] = UU[tv[1]], OU[Up] = UU[tv[4]], Up++)
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6713-L6714` → after: `L7621-L7623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7621-L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7621-L7623) · [Before (L6713-L6714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6713-L6714)

```diff
-         cx = (0, En[Dc[42]])("d2lvNjQz"),
-         Kx = (0, En[Dc[42]])("amtsa2plZndu"),
+         sp = (...UU) => (yv(UU[tv[0]] = tv[4], UU[tv[23]] = tv[7]), (UU[tv[23]] = (OU[UU[tv[1]]] ? cp : Ep)[wU[UU[tv[1]]]]) !== tv[13] && UU[tv[23]] !== void tv[1] ? UU[tv[23]] : -tv[4]),
+         hp = (tv[1], qH[tv[14]])("d2lvNjQz"),
+         Dp = (tv[1], qH[tv[14]])("amtsa2plZndu"),
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6716-L6718` → after: `L7625-L7627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7625-L7627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7625-L7627) · [Before (L6716-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6716-L6718)

```diff
-           [(0, En[Dc[42]])("aW9qZndlODNq"), "2"],
-           [(0, En[Dc[42]])("a3Bq"), "4"],
-           [(0, En[Dc[42]])("dXJocmZm"), "5"]
+           [(tv[1], qH[tv[14]])("aW9qZndlODNq"), "2"],
+           [(tv[1], qH[tv[14]])("a3Bq"), "4"],
+           [(tv[1], qH[tv[14]])("dXJocmZm"), "5"]
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6721-L6722` → after: `L7630-L7631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7630-L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7630-L7631) · [Before (L6721-L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6721-L6722)

```diff
-           [(0, En[Dc[42]])(Dc[205] + Dc[203]), Dc[204]],
-           [(0, En[Dc[42]])(Dc[205] + "w="), Dc[206]]
+           [(tv[1], qH[tv[14]])(tv[81] + tv[79]), tv[80]],
+           [(tv[1], qH[tv[14]])(tv[81] + "w="), "o"]
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6727-L6728` → after: `L7636-L7637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7636-L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7636-L7637) · [Before (L6727-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6727-L6728)

```diff
-             const mm = Object[Dc[225] + Dc[226] + Dc[227] + Dc[228]](Function[Dc[197] + Dc[198]], Dc[224]);
-             return mm === Dc[40] ? Dc[41] : mm.writable !== Dc[170]
+             const UU = Object[tv[99] + tv[100] + tv[101] + tv[102]](Function[tv[73] + tv[74]], tv[98]);
+             return UU === tv[7] ? tv[13] : UU.writable !== tv[11]
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6730` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7639) · [Before (L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6730)

```diff
-             return Dc[41]
+             return tv[13]
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6733` → after: `L7642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7642) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6733)

```diff
-       let bx = Dc[41];
+       let Mp = tv[13];
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6735` → after: `L7644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7644) · [Before (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6735)

```diff
-           bx !== Dc[207] && tc(bx = Dc[41], om(((...mm) => {
+           Mp !== tv[82] && yv(Mp = tv[13], lU(((...UU) => {
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6737` → after: `L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7646) · [Before (L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6737)

```diff
-             const xm = Cm[Dc[200] + Dc[201]](),
+             const pU = gU[tv[76] + tv[77]](),
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6739-L6740` → after: `L7648-L7649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7648-L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7648-L7649) · [Before (L6739-L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6739-L6740)

```diff
-               am = Lm === Dc[41] ? Dc[165] : km(Lm.inbuiltHidden);
-             xm === Dc[170] || Qm === Dc[170] || am === Dc[170] ? bx = Dc[207] : xm === Dc[165] && Qm === Dc[165] && am === Dc[165] && (bx = "3k")
+               EU = oU === tv[13] ? tv[9] : qU(oU.inbuiltHidden);
+             pU === tv[11] || aU === tv[11] || EU === tv[11] ? Mp = tv[82] : pU === tv[9] && aU === tv[9] && EU === tv[9] && (Mp = "3k")
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6743-L6745` → after: `L7652-L7654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7652-L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7652-L7654) · [Before (L6743-L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6743-L6745)

```diff
-         Dx = (0, En[Dc[42]])("eTR5bnM="),
-         ux = (0, En[Dc[42]])("aHRleWpldA=="),
-         Px = (0, En[Dc[42]])("c2RmbGpneGxmY2pr"),
+         Vp = (tv[1], qH[tv[14]])("eTR5bnM="),
+         bp = (tv[1], qH[tv[14]])("aHRleWpldA=="),
+         Cp = (tv[1], qH[tv[14]])("c2RmbGpneGxmY2pr"),
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6747-L6751` → after: `L7656-L7660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7656-L7660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7656-L7660) · [Before (L6747-L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6747-L6751)

```diff
-           [(0, En[Dc[42]])("a3NhZmR1"), Dc[208]],
-           [(0, En[Dc[42]])("ZGZnYWFzZGFz"), Dc[209]],
-           [Px, Dc[174]],
-           [(0, En[Dc[42]])("bGFzZWRraGFz"), Dc[42]],
-           [(0, En[Dc[42]])("cW16ZjhrM24="), Dc[15]]
+           [(tv[1], qH[tv[14]])("a3NhZmR1"), tv[84]],
+           [(tv[1], qH[tv[14]])("ZGZnYWFzZGFz"), tv[58]],
+           [Cp, tv[83]],
+           [(tv[1], qH[tv[14]])("bGFzZWRraGFz"), tv[93]],
+           [(tv[1], qH[tv[14]])("cW16ZjhrM24="), tv[23]]
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6754-L6756` → after: `L7663-L7665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7663-L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7663-L7665) · [Before (L6754-L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6754-L6756)

```diff
-           [Dx, Dc[230]],
-           [ux, Dc[231]],
-           [(0, En[Dc[42]])("bmI3ZnEy"), Dc[14]]
+           [Vp, tv[14]],
+           [bp, tv[60]],
+           [(tv[1], qH[tv[14]])("bmI3ZnEy"), tv[22]]
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6758-L6759` → after: `L7667-L7668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7667-L7668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7667-L7668) · [Before (L6758-L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6758-L6759)

```diff
-         Ax = (0, En[Dc[42]])("bGtxM20="),
-         Zx = (0, En[Dc[42]])("bWtxN3" + Dc[203]),
+         fp = (tv[1], qH[tv[14]])("bGtxM20="),
+         Wp = (tv[1], qH[tv[14]])("bWtxN3" + tv[79]),
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6764` → after: `L7679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7679) · [Before (L6764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6764)

```diff
-             return mm[Dc[15]] = Dc[40], (mm[Dc[15]] = Xm[(0, En[Dc[42]])("V2ViU29ja2V0")]) === Dc[41] || void 0 === mm[Dc[15]] ? void 0 : mm[Dc[15]][Dc[197] + Dc[198]]
+             return UU[-tv[51]] = tv[7], (UU[-tv[51]] = cU[(tv[1], qH[tv[14]])("V2ViU29ja2V0")]) === tv[13] || UU[-tv[51]] === void tv[1] ? void tv[1] : UU[-tv[51]][tv[73] + tv[74]]
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6766` → after: `L7681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7681) · [Before (L6766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6766)

```diff
-             return Dc[40]
+             return tv[7]
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6769-L6771` → after: `L7684-L7686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7684-L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7684-L7686) · [Before (L6769-L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6769-L6771)

```diff
-         Sx = ["send", "close", "addEventListener", "removeEventListener", Dc[214] + Dc[213] + Dc[174]],
-         Tx = ["onmessage", "onopen", "onclos" + Dc[23], "onerro" + Dc[208]];
-       let rx = Dc[165];
+         Fp = ["send", "close", "addEventListener", "removeEventListener", tv[87] + tv[86] + tv[83]],
+         Pp = ["onmessage", "onopen", "onclos" + tv[37], "onerro" + tv[84]];
+       let Ip = tv[9];
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6775-L6776` → after: `L7690-L7691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7690-L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7690-L7691) · [Before (L6775-L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6775-L6776)

```diff
-           Qm === Dc[41] || rx || (rx = Jm((() => {
-             if (ox !== Dc[40] && (0, En.N)(Qm) !== ox) return Dc[170];
+           aU === tv[13] || Ip || (Ip = TU((() => {
+             if (Rp !== tv[7] && (tv[1], qH.O)(aU) !== Rp) return tv[11];
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6778` → after: `L7693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7693) · [Before (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6778)

```diff
-               if ((0, En[Dc[171]])(En[Dc[210]], Qm, [Sx[mm]])) return Dc[170];
+               if ((tv[1], qH[tv[70]])(qH[tv[71]], aU, [Fp[UU]])) return tv[11];
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6780-L6781` → after: `L7695-L7696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7695-L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7695-L7696) · [Before (L6780-L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6780-L6781)

```diff
-               if (Qm[Tx[mm]] !== Dc[41] && Qm[Tx[mm]] !== Dc[40]) return Dc[170];
-             return Dc[165]
+               if (aU[Pp[UU]] !== tv[13] && aU[Pp[UU]] !== tv[7]) return tv[11];
+             return tv[9]
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6784-L6785` → after: `L7699-L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7699-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7699-L7700) · [Before (L6784-L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6784-L6785)

```diff
-         sx = (0, En[Dc[42]])("RXZlbnQ=");
-       let Gx = na[Dc[211]][Dc[234]],
+         xp = (tv[1], qH[tv[14]])("RXZlbnQ=");
+       let zp = ME[tv[85]][tv[108]],
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6787-L6788` → after: `L7702-L7703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7702-L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7702-L7703) · [Before (L6787-L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6787-L6788)

```diff
-       const hx = () => fx++ === Dc[22] ? (fx = Dc[1], Fm(Dc[165]) ? na[Dc[212]].CheckFuncHit : Dc[1]) : Dc[1],
-         Ux = (0, En[Dc[174]])(Dc[41]),
+       const Yp = () => Bp++ === tv[20] ? (Bp = tv[1], nU(tv[9]) ? ME[tv[104]].CheckFuncHit : tv[1]) : tv[1],
+         Np = (tv[1], qH[tv[58]])(tv[13]),
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6791-L6792` → after: `L7706-L7707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7706-L7707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7706-L7707) · [Before (L6791-L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6791-L6792)

```diff
-         const mm = (0, En[Dc[171]])(En.kb, am, [Ym]);
-         Ux[Ym] = mm >= 99 && mm <= Dc[58] ? mm : Dc[1]
+         const UU = (tv[1], qH[tv[70]])(qH.eb, EU, [sU]);
+         Np[sU] = UU >= 99 && UU <= 122 ? UU : tv[1]
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6794-L6795` → after: `L7709-L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7709-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7709-L7710) · [Before (L6794-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6794-L6795)

```diff
-       const wx = (...mm) => {
-           return mm[Dc[0]] = Dc[3], typeof mm[Dc[1]] === Dc[194] + Dc[195] && (0, En[Dc[171]])(En.Y, mm[Dc[2]], [(xm = mm[Dc[1]], (0, En.m)(En.A, xm, []))]) !== Dc[41];
+       const Gp = (UU, pU) => {
+           return typeof UU === tv[68] + tv[69] && (tv[1], qH[tv[70]])(qH.V, pU, [(aU = UU, (0, qH.m)(qH.C, aU, []))]) !== tv[13];
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6801-L6803` → after: `L7716-L7718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7716-L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7716-L7718) · [Before (L6801-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6801-L6803)

```diff
-           [Fc["Dispat" + Dc[213] + Dc[174]], () => !wx(EventTarget[Dc[197] + Dc[198]][Dc[214] + Dc[213] + Dc[174]], Ix)],
-           [Fc.PerformanceNow, () => !wx(performance[Dc[215]], Ex)],
-           [Fc.DateNow, () => !wx(Date[Dc[215]], Ex)]
+           [iv["Dispat" + tv[86] + tv[83]], () => !Gp(EventTarget[tv[73] + tv[74]][tv[87] + tv[86] + tv[83]], Sp)],
+           [iv.PerformanceNow, () => !Gp(performance[tv[89]], ip)],
+           [iv["DateNo" + tv[88]], () => !Gp(Date[tv[89]], ip)]
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6805` → after: `L7720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7720) · [Before (L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6805)

```diff
-         px = (0, En[Dc[174]])(Dc[41]);
+         ep = (tv[1], qH[tv[58]])(tv[13]);
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6807` → after: `L7722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7722) · [Before (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6807)

```diff
-       const Mx = (0, En[Dc[174]])(Dc[41]),
+       const tp = (tv[1], qH[tv[58]])(tv[13]),
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6810-L6811` → after: `L7725-L7726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7725-L7726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7725-L7726) · [Before (L6810-L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6810-L6811)

```diff
-             tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = Dc[41]);
-             const xm = vc((() => (mm[Dc[15]] = em(Dc[170]), mm[Dc[15]] !== Dc[41])));
+             yv(UU[tv[0]] = tv[1], UU[tv[23]] = tv[13]);
+             const pU = Yv((() => (UU[tv[23]] = AU(tv[11]), UU[tv[23]] !== tv[13])));
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6813` → after: `L7728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7728) · [Before (L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6813)

```diff
-             return mm[Dc[15]] !== Dc[41] && bm === Dc[41] && (Qm = mm[Dc[15]][Dc[163]], am = mm[Dc[15]][Dc[164]], bm = bv(Cv(Qm, am))), xm
+             return UU[tv[23]] !== tv[13] && MU === tv[13] && (aU = UU[tv[23]][tv[44]], EU = UU[tv[23]][tv[45]], MU = uD(fv(aU, EU))), pU
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6815` → after: `L7730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7730) · [Before (L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6815)

```diff
-           [Dc[217] + Dc[218]]: (...mm) => {
+           [tv[90] + tv[91]]: (...UU) => {
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6817-L6821` → after: `L7732-L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7732-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7732-L7736) · [Before (L6817-L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6817-L6821)

```diff
-             const xm = Cm[Dc[202]]();
-             if (xm === Dc[3]) return Dc[3];
-             if (Tm[cx]) return Dc[4];
-             const Qm = Kc((() => Xm[Kx] ? Dc[12] : Dc[1]));
-             return Qm !== Dc[1] ? Qm === Dc[12] ? Dc[12] : Dc[1] : xm === cc ? Dc[1] : xm === Dc[19] ? Dc[19] : Fx() === Dc[170] ? Dc[33] : Dc[1]
+             const pU = gU[tv[78]]();
+             if (pU === tv[5]) return tv[5];
+             if (FU[hp]) return tv[3];
+             const aU = Lv((() => cU[Dp] ? tv[6] : tv[1]));
+             return aU !== tv[1] ? aU === tv[6] ? tv[6] : tv[1] : pU === Nv ? tv[1] : pU === tv[21] ? tv[21] : np() === tv[11] ? tv[19] : tv[1]
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6824-L6825` → after: `L7739-L7740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7739-L7740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7739-L7740) · [Before (L6824-L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6824-L6825)

```diff
-           [Dc[219] + "tSubChanged"]: (...mm) => {
-             if (mm[Dc[0]] = Dc[1], zm === jm || Mm) return Dc[165];
+           [tv[92] + "tSubChanged"]: () => {
+             if (kU === JU || eU) return tv[9];
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6830` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7745) · [Before (L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6830)

```diff
-             tc(mm[Dc[0]] = Dc[1], mm[-Dc[216]] = Nx);
+             yv(UU[tv[0]] = tv[1], UU[tv[22]] = Lp);
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6833` → after: `L7748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7748) · [Before (L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6833)

```diff
-               Qm[Dc[1]] < mm[-Dc[216]] && Jm(Qm[Dc[2]]) && (mm[-Dc[216]] = Qm[Dc[1]])
+               aU[tv[1]] < UU[tv[22]] && TU(aU[tv[4]]) && (UU[tv[22]] = aU[tv[1]])
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6835` → after: `L7750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7750) · [Before (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6835)

```diff
-             return mm[-Dc[216]] < Nx ? Ux[mm[-Dc[216]]] : Dc[1]
+             return UU[tv[22]] < Lp ? Np[UU[tv[22]]] : tv[1]
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6837-L6838` → after: `L7752-L7753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7752-L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7752-L7753) · [Before (L6837-L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6837-L6838)

```diff
-           VK: () => Rm ? vQ[Dc[220]] : Dc[5],
-           [Dc[221] + Dc[222] + "Subs"]: (...mm) => {
+           ov: () => mU ? Ka[tv[93]] : 8,
+           [tv[94] + tv[95] + "Subs"]: (...UU) => {
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6840-L6841` → after: `L7755-L7756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7755-L7756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7755-L7756) · [Before (L6840-L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6840-L6841)

```diff
-             const xm = Ym[Dc[178]].YV[Dc[221] + Dc[222]];
-             return typeof xm === Dc[223] && xm > Dc[1] ? xm > Dc[38] ? Dc[38] : xm : Dc[1]
+             const pU = sU.n.hK[tv[94] + tv[95]];
+             return typeof pU === tv[96] && pU > tv[1] ? pU > tv[97] ? tv[97] : pU : tv[1]
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6843-L6849` → after: `L7758-L7764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7758-L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7758-L7764) · [Before (L6843-L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6843-L6849)

```diff
-           ["getCom" + Dc[239]]: (...mm) => {
-             tc(mm[Dc[0]] = Dc[1], mm[Dc[14]] = Dc[40], xx = Dc[1]);
-             for (let Qm = Dc[1]; Qm < fm; Qm++) Yx(Gm[Qm], Dc[170]);
-             for (let Qm = Dc[1]; Qm < yx[Dc[0]]; Qm++) Tm[yx[Qm][Dc[1]]] && Yx(yx[Qm][Dc[2]], Dc[170]);
-             const xm = Kc((() => Yc(atob[Dc[224]](), Km) ? Dc[1] : Dc[2]));
-             xm === Dc[2] && Yx(Dc[193], Dc[170]), Zm();
-             const am = xm === cc ? cc : Kc(((...mm) => {
+           ["getCom" + tv[114]]: (...UU) => {
+             yv(UU[tv[0]] = tv[1], UU[tv[28]] = tv[7], Up = tv[1]);
+             for (let aU = tv[1]; aU < zU; aU++) Hp(xU[aU], tv[11]);
+             for (let aU = tv[1]; aU < vp[tv[0]]; aU++) FU[vp[aU][tv[1]]] && Hp(vp[aU][tv[4]], tv[11]);
+             const pU = Lv((() => uv(atob[tv[98]](), DU) ? tv[1] : tv[4]));
+             pU === tv[4] && Hp("g", tv[11]), WU();
+             const EU = pU === Nv ? Nv : Lv(((...UU) => {
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6851-L6852` → after: `L7766-L7767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7766-L7767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7766-L7767) · [Before (L6851-L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6851-L6852)

```diff
-               const xm = Object[Dc[225] + Dc[226] + Dc[227] + Dc[228]](window, "atob");
-               return xm === Dc[40] ? cc : xm[Dc[229]] !== Dc[40] ? Dc[2] : Dc[1]
+               const pU = Object[tv[99] + tv[100] + tv[101] + tv[102]](window, "atob");
+               return pU === tv[7] ? Nv : pU[tv[103]] !== tv[7] ? tv[4] : tv[1]
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6854` → after: `L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7769) · [Before (L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6854)

```diff
-             am === Dc[2] && Yx("f", Dc[170]);
+             EU === tv[4] && Hp(tv[27], tv[11]);
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6856` → after: `L7771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7771) · [Before (L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6856)

```diff
-             for (let Qm = Dc[1]; Qm < ex[Dc[0]] && !Xm; Qm++) Tm[ex[Qm][Dc[1]]] && Yx(ex[Qm][Dc[2]], Dc[170]);
+             for (let aU = tv[1]; aU < Ap[tv[0]] && !cU; aU++) FU[Ap[aU][tv[1]]] && Hp(Ap[aU][tv[4]], tv[11]);
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6858-L6859` → after: `L7773-L7774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7773-L7774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7773-L7774) · [Before (L6858-L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6858-L6859)

```diff
-             mm[Dc[13]] = Dc[41], fm === Dc[1] && (Um > Dc[1] ? mm[Dc[13]] = hm[Dc[1]] : Im ? mm[Dc[13]] = "fp" : Om || (mm[Dc[13]] = Tm[Dx] ? Dc[230] : Tm[ux] ? Dc[231] : Dc[41]));
-             for (let Qm = Dc[1]; Qm < tx[Dc[0]] && !Xm; Qm++) Tm[tx[Qm][Dc[1]]] && Yx(tx[Qm][Dc[2]], Dc[170]);
+             UU[tv[10]] = tv[13], zU === tv[1] && (uU > tv[1] ? UU[tv[10]] = BU[tv[1]] : LU ? UU[tv[10]] = "fp" : XU || (UU[tv[10]] = FU[Vp] ? tv[14] : FU[bp] ? tv[60] : tv[13]));
+             for (let aU = tv[1]; aU < rp[tv[0]] && !cU; aU++) FU[rp[aU][tv[1]]] && Hp(rp[aU][tv[4]], tv[11]);
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6861-L6875` → after: `L7776-L7785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7776-L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7776-L7785) · [Before (L6861-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6861-L6875)

```diff
-               gm = (0, rv[Dc[14]])(),
-               Ym = gm !== Dc[41] && (0, ix[Dc[178]])(gm);
-             Ym && !Xm && Yx(gm, Dc[165]), Wm && Yx("ix", Dc[165]), sm && Yx("il", Dc[165]);
-             for (let Qm = Dc[1]; Qm < Um; Qm++) Yx(hm[Qm], Dc[170]);
-             for (let Qm = Dc[1]; Qm < Jx[Dc[0]]; Qm++) Tm[Jx[Qm][Dc[1]]] && Yx(Jx[Qm][Dc[2]], Dc[170]);
-             Tm[Ax] && Yx("mk:lk", Dc[170]);
-             const cm = ((...mm) => {
-               mm[Dc[0]] = Dc[2];
-               for (let xm = Dc[1]; xm < kx[Dc[0]]; xm++)
-                 if (mm[Dc[1]] === kx[xm]) return kx[xm];
-               return Dc[41]
-             })(Tm[Zx]);
-             if (cm !== Dc[41] && Yx(cm, Dc[170]), Qm !== Dc[41] && km(Qm.emitReplaced) === Dc[170] && Yx("mk:em", Dc[170]), rx && Yx("3s", Dc[165]), En.ab && Yx("3b", Dc[165]), Zm(), Am && Yx("3d", Dc[165]), Vx(), bx !== Dc[41] && Yx(bx, Dc[165]), Xm && Yx("3g", Dc[165]), gm ===  … [truncated]
-               const mm = km(Qm[Dc[217] + "mMeshHitStac" + Dc[178]]);
-               typeof mm === Dc[162] && (tm = Lv(mm, ym, ym[Dc[0]] - Dc[2]))
+               HU = (tv[1], oD[tv[22]])(),
+               sU = HU !== tv[13] && (tv[1], gp[tv[104]])(HU);
+             sU && !cU && Hp(HU, tv[9]), tU && Hp("ix", tv[9]), ZU && Hp("il", tv[9]);
+             for (let aU = tv[1]; aU < uU; aU++) Hp(BU[aU], tv[11]);
+             for (let aU = tv[1]; aU < Tp[tv[0]]; aU++) FU[Tp[aU][tv[1]]] && Hp(Tp[aU][tv[4]], tv[11]);
+             FU[fp] && Hp("mk:lk", tv[11]);
+             const hU = lp(FU[Wp]);
+             if (hU !== tv[13] && Hp(hU, tv[11]), aU !== tv[13] && qU(aU.emitReplaced) === tv[11] && Hp("mk:em", tv[11]), Ip && Hp("3s", tv[9]), qH.X && Hp("3b", tv[9]), WU(), fU && Hp("3d", tv[9]), Kp(), Mp !== tv[13] && Hp(Mp, tv[9]), cU && Hp("3g", tv[9]), HU === tv[13] || sU | … [truncated]
+               const UU = qU(aU[tv[90] + "mMeshHitStac" + tv[67]]);
+               typeof UU === tv[40] && (rU = Tv(UU, vU, vU[tv[0]] - tv[4]))
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6877-L6886` → after: `L7787-L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7787-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7787-L7791) · [Before (L6877-L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6877-L6886)

```diff
-             tm !== Dc[41] && Yx(tm, Dc[165]), Vm === Dc[41] && vQ[Dc[23]] !== Dc[41] && tc(Vm = xc(vQ[Dc[23]]), Dm = Qc(vQ[Dc[23]], km((() => vQ[Dc[18]] === Dc[41] ? Dc[41] : (0, En[Dc[232]])(vQ[Dc[18]]))))), Vm !== Dc[41] && Yx(Vm, Dc[165]), Dm !== Dc[41] && Yx(Dm, Dc[165]), um  … [truncated]
-             const em = function(mm, xm) {
-               if (null === mm) return null;
-               let Qm = "";
-               for (let am = dv(mm, "://") + 3; am < mm.length && "/" !== mm[am]; am++) Qm += mm[am];
-               return Zv(Qm, xm)
-             }(vQ.i, vQ[Dc[178]]);
-             if (em !== Dc[41] && Yx(em, Dc[165]), xx === Dc[1]) return Dc[41];
-             if (mm[Dc[13]] === Dc[41] && mx[Dc[1]] && !gv(Hm[Dc[1]]))
-               for (let Qm = Dc[2]; Qm < nm; Qm++)
+             rU !== tv[13] && Hp(rU, tv[9]), KU === tv[13] && Ka[tv[37]] !== tv[13] && yv(KU = Rv(Ka[tv[37]]), VU = Fv(Ka[tv[37]], qU((() => Ka[tv[22]] === tv[13] ? tv[13] : (tv[1], qH[tv[105]])(Ka[tv[22]]))))), KU !== tv[13] && Hp(KU, tv[9]), VU !== tv[13] && Hp(VU, tv[9]), bU == … [truncated]
+             const AU = Pv(Ka.i, Ka[tv[70]]);
+             if (AU !== tv[13] && Hp(AU, tv[9]), Up === tv[1]) return tv[13];
+             if (UU[tv[10]] === tv[13] && OU[tv[1]] && !qD(wU[tv[1]]))
+               for (let aU = tv[4]; aU < dU; aU++)
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6889-L6890` → after: `L7794-L7795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7794-L7795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7794-L7795) · [Before (L6889-L6890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6889-L6890)

```diff
-                   for (let xm = Qm; xm > Dc[1]; xm--) tc(Hm[xm] = Hm[xm - Dc[2]], mx[xm] = mx[xm - Dc[2]]);
-                   tc(Hm[Dc[1]] = mm, mx[Dc[1]] = Dc[170]);
+                   for (let pU = aU; pU > tv[1]; pU--) yv(wU[pU] = wU[pU - tv[4]], OU[pU] = OU[pU - tv[4]]);
+                   yv(wU[tv[1]] = UU, OU[tv[1]] = tv[11]);
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6892-L6894` → after: `L7797-L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7797-L7799) · [Before (L6892-L6894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6892-L6894)

```diff
-                 } if (tc(mm[Dc[3]] = Dc[1], mm[Dc[233]] = mm[Dc[13]] === Dc[41] ? Dc[1] : nm), mm[Dc[233]] > Dc[1] && gm !== Dc[41] && Ym && !Xm) {
-               for (let xm = mm[Dc[233]]; xm > Dc[1]; xm--) tc(Hm[xm] = Hm[xm - Dc[2]], mx[xm] = mx[xm - Dc[2]]);
-               tc(Hm[Dc[1]] = gm, mx[Dc[1]] = Dc[165], mm[Dc[3]] = Dc[2], mm[Dc[233]]++)
+                 } if (yv(UU[tv[37]] = tv[1], UU[-tv[106]] = UU[tv[10]] === tv[13] ? tv[1] : dU), UU[-tv[106]] > tv[1] && HU !== tv[13] && sU && !cU) {
+               for (let pU = UU[-tv[106]]; pU > tv[1]; pU--) yv(wU[pU] = wU[pU - tv[4]], OU[pU] = OU[pU - tv[4]]);
+               yv(wU[tv[1]] = HU, OU[tv[1]] = tv[9], UU[tv[37]] = tv[4], UU[-tv[106]]++)
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6896-L6925` → after: `L7801-L7808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7801-L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7801-L7808) · [Before (L6896-L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6896-L6925)

```diff
-             if (mm[-Dc[169]] = Dc[1], Qx++ % Dc[3] === Dc[2])
-               for (let Qm = Dc[2]; Qm < xx; Qm++) vx(Qm) < vx(mm[-Dc[169]]) && (mm[-Dc[169]] = Qm);
-             const Fm = Hm[mm[-Dc[169]]];
-             (mx[mm[-Dc[169]]] ? Ox : Xx)[Fm] = ax++;
-             const Jm = mm[-Dc[169]] >= mm[Dc[3]] && mm[-Dc[169]] < mm[Dc[233]];
-             if (!mx[mm[-Dc[169]]] || Fm === mm[Dc[13]] || mm[-Dc[169]] === Dc[1] && !Jm) return Fm === Dc[174] ? function(mm) {
-               let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
-               if ("string" !== typeof mm) return "t";
-               const Qm = Fv(mm, 0);
-               if (null === Qm || mm.length - Qm.where > 200) return "t";
-               let am = "";
-               for (let cm = Qm.where; cm < mm.length; cm++) am += mm[cm];
-               if (!vv(am)) return "t";
-               let Xm = 2;
-               for (let cm = 0; cm < mm.length;) {
-                 const xm = cv(mm, cm);
- ... (14 more removed lines; see GitHub link above)
+             if (UU[-tv[107]] = tv[1], pp++ % tv[5] === tv[4])
+               for (let aU = tv[4]; aU < Up; aU++) sp(aU) < sp(UU[-tv[107]]) && (UU[-tv[107]] = aU);
+             const nU = wU[UU[-tv[107]]];
+             (OU[UU[-tv[107]]] ? cp : Ep)[nU] = ap++;
+             const TU = UU[-tv[107]] >= UU[tv[37]] && UU[-tv[107]] < UU[-tv[106]];
+             if (!OU[UU[-tv[107]]] || nU === UU[tv[10]] || UU[-tv[107]] === tv[1] && !TU) return nU === tv[83] ? BD(FU[Cp], 62) : nU;
+             const lU = (UU[tv[28]] = UU[tv[10]]) !== tv[13] && UU[tv[28]] !== void tv[1] ? UU[tv[28]] : wU[tv[1]];
+             return lU !== Xp && yv(Xp = lU, dp = (tv[1], qH[tv[58]])(tv[13])), dp[nU] ??= (RU = nU, `~${lD(lU)}~${RU}`);
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6929-L6930` → after: `L7812-L7813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7812-L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7812-L7813) · [Before (L6929-L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6929-L6930)

```diff
-       let jx = na[Dc[211]][Dc[234]];
-       const qx = () => Gx !== na[Dc[211]][Dc[234]] ? Gx : jx;
+       let yp = ME[tv[85]][tv[108]];
+       const kp = () => zp !== ME[tv[85]][tv[108]] ? zp : yp;
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6932` → after: `L7815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7815) · [Before (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6932)

```diff
-         Lx = Dc[3],
+         mp = tv[5],
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6938` → after: `L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7832) · [Before (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6938)

```diff
-           mm[Dc[0]] = Dc[2];
+           UU[tv[0]] = tv[4];
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6941-L6942` → after: `L7835-L7836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7835-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7835-L7836) · [Before (L6941-L6942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6941-L6942)

```diff
-             if (typeof xm === Dc[194] + Dc[195] && !(mm[Dc[1]] instanceof xm) && !(0, En.E)(mm[Dc[1]])) return Gx = na[Dc[211]].NotEvent, Dc[1];
-             if (mm[Dc[1]].isTrusted === Dc[165]) return Dc[1];
+             if (typeof pU === tv[68] + tv[69] && !(UU[tv[1]] instanceof pU) && !(tv[1], qH.F)(UU[tv[1]])) return zp = ME[tv[85]].NotEvent, tv[1];
+             if (UU[tv[1]].isTrusted === tv[9]) return tv[1];
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6945` → after: `L7839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7839) · [Before (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6945)

```diff
-             return Qm < Dc[35] ? (Gx = na[Dc[211]]["FewPropertie" + Dc[209]], Dc[1]) : hx()
+             return aU < tv[30] ? (zp = ME[tv[85]]["FewPropertie" + tv[58]], tv[1]) : Yp()
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6958` → after: `L7852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7852) · [Before (L6958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6958)

```diff
-           tc(mm[Dc[0]] = Dc[3], mm[Dc[235]] = Dc[40]);
+           yv(UU[tv[0]] = tv[5], UU[tv[110]] = tv[7]);
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6960` → after: `L7854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7854) · [Before (L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6960)

```diff
-               mm[Dc[235]] = mm[Dc[2]]()
+               UU[tv[110]] = UU[tv[4]]()
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6963` → after: `L7857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7857) · [Before (L6963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6963)

```diff
-           px[Qm] = [mm[Dc[1]], () => !xm || mm[Dc[2]]() !== mm[Dc[235]]]
+           ep[aU] = [UU[tv[1]], () => !pU || UU[tv[4]]() !== UU[tv[110]]]
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6965` → after: `L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7859) · [Before (L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6965)

```diff
-         Py: (...mm) => {
+         rA: (...UU) => {
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6968-L6979` → after: `L7862-L7863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7862-L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7862-L7863) · [Before (L6968-L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6968-L6979)

```diff
-           return ((...mm) => {
-             if (tc(mm[Dc[0]] = Dc[2], mm[Dc[15]] = Dc[40], mm[Dc[14]] = Dc[40]), Qm !== Dc[41]) {
-               const xm = km(Qm.tg),
-                 am = "v3" === xm ? Dc[4] : "v5" === xm ? Dc[22] : "v6" === xm ? Dc[19] : Dc[3];
-               am !== Dc[3] && (Lx = am);
-               const Xm = km(Qm["inbuil" + Dc[237] + Dc[238]]);
-               typeof Xm === Dc[223] && Xm >= Dc[1] && Xm <= Dc[79] && (Xm | Dc[1]) === Xm && (Cx = Xm), tc(mm[Dc[15]] = km(Qm.reflectApplyHit), mm[Dc[14]] = km(Qm.definerHit))
-             }
-             const xm = mm[Dc[1]] ? Dc[16] : "11" === mm[Dc[14]] ? Dc[79] : "13" === mm[Dc[14]] ? Dc[77] : mm[Dc[15]] !== Dc[40] && mm[Dc[15]] !== Dc[41] ? Dc[3] : "10" === mm[Dc[14]] ? Dc[35] : "12" === mm[Dc[14]] ? Dc[28] : Dc[1];
-             xm !== Dc[1] && (Rx = xm)
-           })(xm), zx++ % 10 === Dc[1] && (dx(), vc((() => !Yc(Xm[Om][Dc[224]][Dc[224]](), Km))) && (jx = jx === na[Dc[211]][Dc[236]] ? na[Dc[211]][Dc[236]] : na[Dc[211]].Fr), vc((() => !Yc(Xm[Om][Dc[224]](), Km))) && (jx = na[Dc[211]][Dc[236]])), {
-             flags: xm ? na[Dc[212]].Butto : Dc[1],
+           return Ua(pU), op++ % 10 === tv[1] && (Zp(), Yv((() => !uv(cU[XU][tv[98]][tv[98]](), DU))) && (yp = yp === ME[tv[85]][tv[111]] ? ME[tv[85]][tv[111]] : ME[tv[85]].Fr), Yv((() => !uv(cU[XU][tv[98]](), DU))) && (yp = ME[tv[85]][tv[111]])), {
+             flags: pU ? ME[tv[104]].Butto : tv[1],
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6981-L6984` → after: `L7865-L7868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7865-L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7865-L7868) · [Before (L6981-L6984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6981-L6984)

```diff
-               [na[Dc[209]].PhysicsVersion, Lx],
-               [na[Dc[209]]["Inbuil" + Dc[237] + Dc[238]], Cx],
-               [na[Dc[209]]["AltCom" + Dc[239]], Rx],
-               [na[Dc[209]]["ProbeUsedPro" + Dc[204]], qx()]
+               [ME[tv[14]].PhysicsVersion, mp],
+               [ME[tv[14]]["Inbuil" + tv[112] + tv[113]], wp],
+               [ME[tv[14]]["AltCom" + tv[114]], Op],
+               [ME[tv[14]]["ProbeUsedPro" + tv[80]], kp()]
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6991` → after: `L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7875) · [Before (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6991)

```diff
-     (0, HQ.C)(Ng.F), (0, DQ.L)(HQ.p);
+     (0, dE.t)(xs.O), (0, qa.D)(dE.l);
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6993` → after: `L7877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7877) · [Before (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6993)

```diff
-       Zc = ta.b,
+       gv = ZE.e,
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7081` → after: `L7965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7965) · [Before (L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7081)

```diff
-         if (this.stopped) return ma.e;
+         if (this.stopped) return HE.c;
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7120` → after: `L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8004) · [Before (L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7120)

```diff
-               return cm(xa(am > 0 ? xm / am : xm > 0 ? Ym.volume : 0), Qm), Km
+               return hU(sE(EU > 0 ? pU / EU : pU > 0 ? sU.volume : 0), aU), DU
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7148` → after: `L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8032) · [Before (L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7148)

```diff
-     }((0, cQ.e)(), !0);
+     }((0, Va.d)(), !0);
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7151` → after: `L8035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8035) · [Before (L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7151)

```diff
-         client: String(Ux.c)
+         client: String(Sp.b)
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7201` → after: `L8086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8086) · [Before (L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7201)

```diff
-           return 0 === Om.size ? xm : xm.catch((() => nm(mm, "join")))
+           return 0 === XU.size ? pU : pU.catch((() => dU(UU, "join")))
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7205` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8090) · [Before (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7205)

```diff
-       load: mm => (0, Hm.m)(Hc, mm),
+       load: UU => (0, Up.t)(lA, UU),
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7208` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8093) · [Before (L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7208)

```diff
-       markLoaded: Vm.q
+       markLoaded: KU.s
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7213-L7216` → after: `L8098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8098) · [Before (L7213-L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7213-L7216)

```diff
-       (function(mm) {
-         const xm = (0, ba.qb)(mm);
-         return "greenville" === xm ? !(0, ba.ob)(mm) : "classic" !== xm ? CY.has(xm) : !(0, Nx.g)(mm) && !RY.has((0, ba.ob)(mm))
-       })(mm) && (null === (xm = KK) || void 0 === xm || xm.prestart())
+       DD(UU) && (null === (pU = GA) || void 0 === pU || pU.prestart())
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7246` → after: `L8128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8128) · [Before (L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7246)

```diff
-         await mm.ensure(null !== (xm = null === (Qm = fK) || void 0 === Qm ? void 0 : Qm.joinedGlLook()) && void 0 !== xm ? xm : "classic")
+         await UU.ensure(null !== (pU = null === (aU = dn) || void 0 === aU ? void 0 : aU.joinedGlLook()) && void 0 !== pU ? pU : "classic")
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7248` → after: `L8130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8130) · [Before (L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7248)

```diff
-         throw new Hm.b(am)
+         throw new Up.d(EU)
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7260` → after: `L8149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8149) · [Before (L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7260)

```diff
-           console.error(`${Jc} a startup listener threw`, xm)
+           console.error(`${kv} a startup listener threw`, pU)
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7295` → after: `L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8184) · [Before (L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7295)

```diff
-         cK: 0
+         ud: 0
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7339` → after: `L8228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8228) · [Before (L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7339)

```diff
-           this.ny = mm, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
+           this.sA = UU, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7343` → after: `L8232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8232) · [Before (L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7343)

```diff
-           this.joinedAtMs = mm, this.packSinceMs = xm ? null !== (Qm = this.packSinceMs) && void 0 !== Qm ? Qm : mm : null, this.marksPassed = 0
+           this.joinedAtMs = UU, this.packSinceMs = pU ? null !== (aU = this.packSinceMs) && void 0 !== aU ? aU : UU : null, this.marksPassed = 0
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7366-L7372` → after: `L8255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8255) · [Before (L7366-L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7366-L7372)

```diff
-           return null !== nm && function(mm, xm) {
-             let {
-               backend: Qm,
-               device: am
-             } = mm;
-             return "not_ios" !== am && xm < 1 / ("rust_webgpu" === Qm ? sa : Ga)
-           }(nm, this.ny) ? {
+           return null !== dU && eE(dU, this.sA) ? {
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7382` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8265) · [Before (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7382)

```diff
-             lossMemory: null === Qm ? "none" : `${wa(Qm.bytes)}:${wa(this.peakBytes)}:${Math.max(0,Math.round(xm-Qm.atMs))}`,
+             lossMemory: null === aU ? "none" : `${kE(aU.bytes)}:${kE(this.peakBytes)}:${Math.max(0,Math.round(pU-aU.atMs))}`,
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7398` → after: `L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8281) · [Before (L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7398)

```diff
-           const ym = mm => null === mm ? "none" : String(Math.min(um.lb, Km(fa(mm, xm)))),
+           const vU = UU => null === UU ? "none" : String(Math.min(bU.hb, DU(QE(UU, pU)))),
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7400` → after: `L8283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8283) · [Before (L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7400)

```diff
-             Fm = null !== (Qm = null === (am = this.last) || void 0 === am ? void 0 : am.sunShadows) && void 0 !== Qm ? Qm : null,
+             nU = null !== (aU = null === (EU = this.last) || void 0 === EU ? void 0 : EU.sunShadows) && void 0 !== aU ? aU : null,
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7402` → after: `L8285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8285) · [Before (L7402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7402)

```diff
-           return `${Xm}:${em}:${[(0,ra.m)(nm),bm,Om,Math.min(99,(0,Sa.w)(gm)),Math.min(99.9,Ym/1e6).toFixed(1),cm,ym(this.joinedAtMs),ym(null===nm?null:this.packSinceMs)].join(":")}`
+           return `${cU}:${AU}:${[(0,GE.k)(dU),MU,XU,Math.min(99,(0,NE.E)(HU)),Math.min(99.9,sU/1e6).toFixed(1),hU,vU(this.joinedAtMs),vU(null===dU?null:this.packSinceMs)].join(":")}`
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7408` → after: `L8291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8291) · [Before (L7408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7408)

```diff
-       zy = Object.assign((mm => (mm[0] !== tY.e.Board && mm[0] !== tY.e.Leaderboard || (qy = !0), [0, 0])), {
+       RM = Object.assign((UU => (UU[0] !== Ih.d.Board && UU[0] !== Ih.d.Leaderboard || (lM = !0), [0, 0])), {
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7427` → after: `L8310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8310) · [Before (L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7427)

```diff
-       console.warn(`${Jc} chunk cancels from the server this session: ${mm}`)
+       console.warn(`${kv} chunk cancels from the server this session: ${UU}`)
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7452` → after: `L8335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8335) · [Before (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7452)

```diff
-           if (null !== Qm && Qm !== this.join && (this.join = Qm, this.marked = 0), null === this.join || (null === am ? !Xm : am !== this.join)) return 0;
+           if (null !== aU && aU !== this.join && (this.join = aU, this.marked = 0), null === this.join || (null === EU ? !cU : EU !== this.join)) return 0;
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7465` → after: `L8348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8348) · [Before (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7465)

```diff
-           mm !== this.join && (this.join = mm, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(xm), this.waitingSinceMs = Qm ? xm : null
+           UU !== this.join && (this.join = UU, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(pU), this.waitingSinceMs = aU ? pU : null
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7483-L7484` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8366-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8366-L8367) · [Before (L7483-L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7483-L7484)

```diff
-     const Ae = new qX.b(new Ra.c),
-       Ze = new zX.e(new Ra.c, {
+     const UK = new sX.c(new hc.b),
+       pK = new hX.b(new hc.b, {
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7497-L7498` → after: `L8380-L8381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8380-L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8380-L8381) · [Before (L7497-L7498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7497-L7498)

```diff
-             am.blockingDuration >= am.duration / 2 && am.duration > (null !== (xm = null === (Qm = this.longest) || void 0 === Qm ? void 0 : Qm.duration) && void 0 !== xm ? xm : 0) && (this.longest = am)
-           }, this.observer = (0, CX.f)("long-animation-frame", this.onEntry)
+             EU.blockingDuration >= EU.duration / 2 && EU.duration > (null !== (pU = null === (aU = this.longest) || void 0 === aU ? void 0 : aU.duration) && void 0 !== pU ? pU : 0) && (this.longest = EU)
+           }, this.observer = (0, vX.g)("long-animation-frame", this.onEntry)
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7505` → after: `L8388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8388) · [Before (L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7505)

```diff
-           const Qm = new LX.g;
+           const aU = new DX.j;
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7508` → after: `L8391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8391) · [Before (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7508)

```diff
-           this.stalled(xm.duration, `${(0,LX.s)(xm.duration)} ${(0,LX.l)(xm.duration,am,0)}`, am)
+           this.stalled(pU.duration, `${(0,DX.D)(pU.duration)} ${(0,DX.s)(pU.duration,EU,0)}`, EU)
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7529-L7532` → after: `L8412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8412) · [Before (L7529-L7532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7529-L7532)

```diff
-         return null === Qm ? null : mm === Qm ? (this.game = null, null) : function(mm) {
-           const xm = ga.ub.PlayerBound | ga.wb.PlayerChunk;
-           return (mm & xm) === xm
-         }(xm) ? (this.game = null, Qm) : null
+         return null === aU ? null : UU === aU ? (this.game = null, null) : AX(pU) ? (this.game = null, aU) : null
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7534` → after: `L8414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8414) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7534)

```diff
-     }(HX.k);
+     }(MX.f);
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7540-L7541` → after: `L8420-L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8420-L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8420-L8421) · [Before (L7540-L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7540-L7541)

```diff
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iQ.l;
-           this.LK = mm, this.hidden = xm, this.countdown = null, this.stuckJoins = 0, this.TO = null, this.restoringShown = !1, this.published = null
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ma.j;
+           this.Ov = UU, this.hidden = pU, this.countdown = null, this.stuckJoins = 0, this.qA = null, this.restoringShown = !1, this.published = null
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7544` → after: `L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8424) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7544)

```diff
-           this.end(), this.countdown = new iQ.e(15e3, (() => {
+           this.end(), this.countdown = new ma.b(15e3, (() => {
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7556` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8436) · [Before (L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7556)

```diff
-           this.restoringShown = mm, this.show(this.TO)
+           this.restoringShown = UU, this.show(this.qA)
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7559` → after: `L8439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8439) · [Before (L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7559)

```diff
-           this.TO = mm;
+           this.qA = UU;
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7561` → after: `L8441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8441) · [Before (L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7561)

```diff
-           xm !== this.published && (this.published = xm, this.LK(xm))
+           pU !== this.published && (this.published = pU, this.Ov(pU))
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7564` → after: `L8444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8444) · [Before (L7564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7564)

```diff
-         Ym.k.LK(Vm.e, mm)
+         sU.n.Ov(KU.f, UU)
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7568` → after: `L8448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8448) · [Before (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7568)

```diff
-           this.LK = mm, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
+           this.Ov = UU, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7595` → after: `L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8475) · [Before (L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7595)

```diff
-           mm !== this.shown && (this.shown = mm, this.LK(mm))
+           UU !== this.shown && (this.shown = UU, this.Ov(UU))
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7598` → after: `L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8478) · [Before (L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7598)

```diff
-         Ym.k.LK(Vm.j, mm), he.restoring(mm)
+         sU.n.Ov(KU.k, UU), vK.restoring(UU)
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7600` → after: `L8480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8480) · [Before (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7600)

```diff
-     sQ.c.setGameInView(YV);
+     Ga.e.setGameInView(uC);
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7621` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8501) · [Before (L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7621)

```diff
-           return null !== xm && mm - xm.atMs < 3e4 ? xm : null
+           return null !== pU && UU - pU.atMs < 3e4 ? pU : null
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7631` → after: `L8511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8511) · [Before (L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7631)

```diff
-               firstLostAtMs: null !== (xm = null === am || void 0 === am ? void 0 : am.firstLostAtMs) && void 0 !== xm ? xm : mm.lostAtMs,
+               firstLostAtMs: null !== (pU = null === EU || void 0 === EU ? void 0 : EU.firstLostAtMs) && void 0 !== pU ? pU : UU.lostAtMs,
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7635` → after: `L8515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8515) · [Before (L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7635)

```diff
-             this.report(`webgl_restored_${Xm}_${mm.delay}`, `WebGL2 context restored (${Xm}, wasm${(0,JQ.f)()})`)
+             this.report(`webgl_restored_${cU}_${UU.delay}`, `WebGL2 context restored (${cU}, wasm${(0,Pa.k)()})`)
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7643` → after: `L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8523) · [Before (L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7643)

```diff
-               am = null === Qm ? mm.delay : (0, tQ.m)(this.now() - Qm.firstLostAtMs),
+               EU = null === aU ? UU.delay : (0, Fa.e)(this.now() - aU.firstLostAtMs),
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7645` → after: `L8525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8525) · [Before (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7645)

```diff
-             this.report(`webgl_rejoin_${Xm}_${am}`, `WebGL2 context not restored: rejoining (wasm${(0,JQ.f)()})`)
+             this.report(`webgl_rejoin_${cU}_${EU}`, `WebGL2 context not restored: rejoining (wasm${(0,Pa.k)()})`)
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7653` → after: `L8533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8533) · [Before (L7653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7653)

```diff
-             delay: (0, tQ.m)(this.now() - mm),
+             delay: (0, Fa.e)(this.now() - UU),
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7661` → after: `L8541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8541) · [Before (L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7661)

```diff
-           this.deps = mm, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = UU, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7696` → after: `L8576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8576) · [Before (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7696)

```diff
-             am = () => this.lastLostAtMs + FQ.c + 5e3,
+             EU = () => this.lastLostAtMs + Ta.b + 5e3,
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7732` → after: `L8612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8612) · [Before (L7732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7732)

```diff
-             } = (0, TQ.l)(mm, xm - Qm);
+             } = (0, Ya.n)(UU, pU - aU);
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7737` → after: `L8617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8617) · [Before (L7737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7737)

```diff
-           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(TQ.b)
+           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Ya.d)
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7740` → after: `L8620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8620) · [Before (L7740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7740)

```diff
-           this.storage.setItem(TQ.b, mm)
+           this.storage.setItem(Ya.d, UU)
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7744` → after: `L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8624) · [Before (L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7744)

```diff
-         probe: () => dQ("rust_webgl1" === (0, Ng.F)()),
+         probe: () => La("rust_webgl1" === (0, xs.O)()),
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7771` → after: `L8661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8661) · [Before (L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7771)

```diff
-         renderer: RQ.c[Qm]
+         renderer: XE.d[aU]
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7773` → after: `L8663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8663) · [Before (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7773)

```diff
-       return mm === xm ? am : {
+       return UU === pU ? EU : {
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7782` → after: `L8672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8672) · [Before (L7782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7782)

```diff
-       return qc ??= Promise.all([Qm.e(228), Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(293), Qm.e(124), Qm.e(318), Qm.e(314), Qm.e(114), Qm.e(292), Qm.e(60), Qm.e(206), Qm.e(351), Qm.e(313), Qm.e(85)]).then((() => Qm(55024))).then((mm => (jc = mm, Object.assign(globalThis,  … [truncated]
+       return rA ??= Promise.all([aU.e(230), aU.e(107), aU.e(123), aU.e(311), aU.e(153), aU.e(294), aU.e(124), aU.e(319), aU.e(315), aU.e(293), aU.e(114), aU.e(60), aU.e(207), aU.e(353), aU.e(314), aU.e(85)]).then((() => aU(55653))).then((UU => (CA = UU, Object.assign(globalThis,  … [truncated]
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7790-L7791` → after: `L8680-L8681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8680-L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8680-L8681) · [Before (L7790-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7790-L7791)

```diff
-       return Wc ??= Qm.e(83).then((() => Qm(55893))).catch((mm => {
-         throw Wc = null, new Hm.b(mm)
+       return bA ??= Promise.all([aU.e(171), aU.e(83)]).then((() => aU(56583))).catch((UU => {
+         throw bA = null, new Up.d(UU)
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7816-L7817` → after: `L8706-L8707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8706-L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8706-L8707) · [Before (L7816-L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7816-L7817)

```diff
-       ic || (ic = !0, Zg.i.setHost(new xF), (0, SX.l)(), Vg.e.setFollower(Db), Object.assign(globalThis, {
-         bloxdPreviews: Zg.i
+       VA || (VA = !0, vs.h.setHost(new BK), (0, ic.q)(), cs.g.setFollower(Fb), Object.assign(globalThis, {
+         bloxdPreviews: vs.h
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7830` → after: `L8720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8720) · [Before (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7830)

```diff
-       Mc = !0, Ie = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Ee = !Ie, console.info(`${Jc} starting`), Ie && !(0, Ha.f)(window.location.pathname) || qb(), lc || (lc = !0, (0, Vm.Ab)(new zQ(sF, EF, Re)), (0, Fm.p)(new LQ), (0, Vm.yb)(n … [truncated]
+       KA = !0, KK = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), VK = !KK, console.info(`${kv} starting`), KK && !(0, Dc.f)(window.location.pathname) || vC(), MA || (MA = !0, (0, KU.Kb)(new aE(CV, PV, ZK)), (0, nU.q)(new EE), (0, KU.Gb)(n … [truncated]
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7833` → after: `L8723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8723) · [Before (L7833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7833)

```diff
-         xm = Vc("qrnxbtr8ion", (() => {
+         pU = Qv("5vkep3z1h9c", (() => {
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7835-L7836` → after: `L8725-L8726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8725-L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8725-L8726) · [Before (L7835-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7835-L7836)

```diff
-           return null !== (mm = null === (xm = vK) || void 0 === xm ? void 0 : xm.ws) && void 0 !== mm ? mm : null
-         }), mm, "wodxhjikrq")
+           return null !== (UU = null === (pU = NA) || void 0 === pU ? void 0 : pU.ws) && void 0 !== UU ? UU : null
+         }), UU, "joysludpwv")
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7838` → after: `L8728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8728) · [Before (L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7838)

```diff
-         console.error(`${Jc} probes`, am)
+         console.error(`${kv} probes`, EU)
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7840-L7870` → after: `L8730-L8731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8730-L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8730-L8731) · [Before (L7840-L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7840-L7870)

```diff
-       const Qm = function() {
-         const mm = (0, fn.p)(),
-           xm = (0, fn.j)();
-         let Qm = !1;
-         return am => {
-           mm && !Qm && (Qm = !0, (0, AX.reportStaleBuildReload)(mm, xm, am))
-         }
-       }();
-       Pb(), Ie || function() {
-         const mm = function(mm) {
-           var xm;
-           const Qm = new URLSearchParams(mm),
-             am = Qm.get("game");
-           return am ? {
-             game: am,
-             lobby: null !== (xm = Qm.get("lobby")) && void 0 !== xm ? xm : null
- ... (15 more removed lines; see GitHub link above)
+       const aU = KH();
+       Ib(), KK || GK(), WK = pU, LK(pU, aU)
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7874-L8189` → after: `L8735-L8782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8735-L8782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8735-L8782) · [Before (L7874-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7874-L8189)

```diff
-       (async function(mm) {
-         var xm, am, Xm, Om, nm, gm;
-         Ce > 0 && (sm = Ce, Gm = performance.now(), km = null, om = null, Tm = "previews", rm = null, dm = !1, (0, AX.setCrashCoreRecycles)(Ce));
-         if ("undefined" === typeof WebAssembly) return nb("noWebAssembly", {
-           decline: "unsupported",
-           detail: "This browser has no WebAssembly",
-           details: {}
-         }), null;
-         const cm = (0, Ng._)();
-         let Km = await (0, Ng.Q)();
-         const ym = Yb(Km) ? vb(Km, cm) : null,
-           em = null === ym ? null : (0, ig.c)(ym.saysBlocked, Date.now());
-         if (null !== ym && null !== em) {
-           const mm = await async function(mm, xm, Qm) {
-             const {
-               detail: am,
- ... (300 more removed lines; see GitHub link above)
+       bb(UU).then((UU => {
+         var aU;
+         (pU(RA), BA(null !== UU), null !== UU ? (lU = performance.now(), LU("ok"), pK.reach("core_ready", performance.now())) : (NU(), pK.done()), ZA(UU), null === UU) ? null === (aU = CA) || void 0 === aU || aU.pagePreviews().endSession(null === (0, Qp.l)()): nn("booted")
+       }), (UU => {
+         pU(RA), BA(!1), NU(), pK.done(), ZA(null), eC({
+           site: mv,
+           error: UU,
+           header: null
+         }, RA)
+       }))
+     }
+ 
+     function GK() {
+       const UU = IK(window.location.search);
+       if (UU) return (0, ip.i)(UU.game) && Ib().request(), void QK(UU.game, UU.lobby);
+       const pU = new URLSearchParams(window.location.search).get("ws");
+ ... (32 more added lines; see GitHub link above)
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8191-L8244` → after: `L8784-L8787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8784-L8787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8784-L8787) · [Before (L8191-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8191-L8244)

```diff
-           Zm = await Pm
-         } catch (mQ) {
-           return Em("fetch"), await BV({
-             site: Sc,
-             error: mQ
-           }, (() => {
-             (0, AX.showUnsupported)((0, kx.w)("fetch"), LY.g.fetch, `the ${null!==bm&&void 0!==bm?bm:"client"} build did not load: ${String(mQ)}`)
-           })), null
-         }
-         const Im = (0, Ng.m)(),
-           Bm = !Im && !0 !== rQ.i.getItem(Ac),
-           pm = !Im && "loading" === (0, Ex.y)();
-         hm("load"), await (0, wg.c)(Zm, {
-           reloadFailedDownload: Bm
-         }), pm && !(0, Ex.Q)() && await (0, wg.c)(Zm, {
-           reloadFailedDownload: Bm
- ... (38 more removed lines; see GitHub link above)
+           const [aU, EU] = await Promise.all([XU(), this.deps.builtIns()]);
+           if (cU !== this.latest) return !1;
+           const dU = await aU(pU, PE, {
+             builtIns: EU
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8246-L8293` → after: `L8789-L8803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8789-L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8789-L8803) · [Before (L8246-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8246-L8293)

```diff
-           lm = xm.outOfMemory, Mm = xm.spent;
-           const {
-             tries: Qm,
-             recovered: am
-           } = xm, Xm = am ? mm : (0, Ex.i)();
-           (0, AX.reportLoadRecovery)({
-             step: "load",
-             stage: im,
-             oom: lm,
-             outcome: am ? "recovered" : "gaveUp",
-             tries: Qm,
-             detail: Xm
-           })
-         }
-         km ??= performance.now();
-         const Wm = mK;
- ... (32 more removed lines; see GitHub link above)
+           if (cU !== this.latest) return !1;
+           const HU = this.call(UU, dU);
+           if (void 0 === HU) throw new FE("the compiled animations didn't read against the built-in pack");
+           return this.held = {
+             module: UU,
+             files: pU
+           }, IE(HU), !0
+         } catch (HU) {
+           var dU;
+           if (cU !== this.latest) return !1;
+           this.drop(UU), 0 === aU && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", HU);
+           const EU = (null !== (dU = this.deps.retryAfterMs) && void 0 !== dU ? dU : RE)[aU];
+           return void 0 === EU || HU instanceof FE || (0, lE.i)(UU) || setTimeout((() => {
+             cU === this.latest && this.load(UU, pU, aU + 1)
+           }), EU), !1
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8295-L8298` → after: `L8805-L8806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8805-L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8805-L8806) · [Before (L8295-L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8295-L8298)

```diff
-         0 === Ce && (0, px.J)(Zm.url()) && (0, AX.reportUnstreamedCoreLoad)();
-         const jm = (0, Ex.A)();
-         let qm, zm = Wm;
-         hm("core");
+       }
+       call(UU, pU) {
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8300-L8313` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8808) · [Before (L8300-L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8300-L8313)

```diff
-           zm = {
-             ...Wm,
-             wasm: jm.Ye()
-           };
-           const {
-             cF: mm
-           } = Zm.bindings, xm = mm.gM();
-           if (xm !== na.I) return Em("core_other"), eV({
-             site: Ca.d,
-             error: `core ABI ${xm}, page ABI ${na.I}`,
-             header: null
-           }, zm), null;
-           const [Qm, am] = (0, na.De)();
-           qm = new mm(Qm, am), je = qm
+           return UU.dL(pU)
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8315-L9324` → after: `L8810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8810) · [Before (L8315-L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8315-L9324)

```diff
-           return Em(`core_${Um(mQ)}`), eV({
-             site: Ca.d,
-             error: mQ,
-             header: null
-           }, zm), null
-         }
-         Em("ok"), mK = zm, xK = Zm.bindings;
-         const Cm = new Ca.f(qm, Ex.t, {
-           onCrash: mm => {
-             var xm;
-             null === (xm = Oe) || void 0 === xm || xm.crashed(mm),
-               function(mm, xm, Qm, am) {
-                 if ("webgpu" !== xm || (0, Ng.g)()) return !1;
-                 const Xm = (0, ta.Tb)(mm.site, mm.error);
-                 if (null === Xm) return !1;
-                 if (null !== (0, ta.Hb)(Xm, am, (0, Za.b)(mm.error))) return (0, AX.countRenderLost)(Xm, mm.error, My), !1;
- ... (994 more removed lines; see GitHub link above)
+           throw (0, lE.l)(UU, aU), aU
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9332` → after: `L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8818) · [Before (L9332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9332)

```diff
-         if (this.held = null, (null === xm || void 0 === xm ? void 0 : xm.module) === mm && !(0, Va.j)(mm)) try {
+         if (this.held = null, (null === pU || void 0 === pU ? void 0 : pU.module) === UU && !(0, lE.i)(UU)) try {
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9337` → after: `L8823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8823) · [Before (L9337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9337)

```diff
-       compiler: Ka.d,
+       compiler: rE.c,
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9353` → after: `L8853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8853) · [Before (L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9353)

```diff
-           } = await Qm.e(161).then((() => Qm(55899)));
+           } = await aU.e(161).then((() => aU(56587)));
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9373` → after: `L8877-L8879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8877-L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8877-L8879) · [Before (L9373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9373)

```diff
-       const cm = () => !0 === (null === Ym || void 0 === Ym ? void 0 : Ym.aborted);
+       const hU = () => !0 === (null === sU || void 0 === sU ? void 0 : sU.aborted),
+         DU = (0, sa.e)(sU),
+         vU = IA;
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9375` → after: `L8881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8881) · [Before (L9375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9375)

```diff
-       null === (xm = Le) || void 0 === xm || xm.cancel();
+       IA = null, null === (pU = FK) || void 0 === pU || pU.cancel();
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9377` → after: `L8883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8883) · [Before (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9377)

```diff
-       Fy = null, qb(), (0, GX.e)();
+       tn = null, vC(), (0, Jc.g)();
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9386` → after: `L8892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8892) · [Before (L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9386)

```diff
-           kind: "bQ"
+           kind: "Fp"
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9391` → after: `L8897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8897) · [Before (L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9391)

```diff
-         if (bm = performance.now(), !cm()) oV(null !== (Dm = null === (um = mm.target.session) || void 0 === um ? void 0 : um.gameNameWithVariation) && void 0 !== Dm ? Dm : null);
+         if (bU = performance.now(), !hU()) Xr(null !== (CU = null === (rU = UU.target.session) || void 0 === rU ? void 0 : rU.gameNameWithVariation) && void 0 !== CU ? CU : null);
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9398` → after: `L8904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8904) · [Before (L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9398)

```diff
-             kind: "bQ"
+             kind: "Fp"
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9401` → after: `L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8907) · [Before (L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9401)

```diff
-         const Xm = performance.now();
+         const cU = null !== vU && void 0 !== vU ? vU : performance.now();
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9403-L9409` → after: `L8909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8909) · [Before (L9403-L9409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9403-L9409)

```diff
-         cm() || (nm = function(mm, xm) {
-           Bm(), mm || dm || null !== rm && "ok" !== rm || (dm = !0, (0, Vm.db)("wasm_boot_wait", performance.now(), `${Tm}:${xm()}:${(0,tm.f)()}`)), fm++;
-           let Qm = !1;
-           return () => {
-             Qm || (Qm = !0, fm--)
-           }
-         }(QK, Bx.k), null === Ym || void 0 === Ym || Ym.addEventListener("abort", nm, {
+         hU() || (dU = iU(PA, tp.k), null === sU || void 0 === sU || sU.addEventListener("abort", dU, {
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9412` → after: `L8912-L8914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8912-L8914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8912-L8914) · [Before (L9412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9412)

```diff
-         const ym = await OK;
+         const nU = await OK(zA, DU).catch((UU => {
+           throw IA = cU, UU
+         }));
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9417-L9423` → after: `L8919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8919) · [Before (L9417-L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9417-L9423)

```diff
-         if (function(mm) {
-             var xm, Qm;
-             if (Jm.c.markGameEngineConstructed(), Sm) return;
-             Sm = !0;
-             const am = Math.max(mm, null !== (xm = Zm) && void 0 !== xm ? xm : mm);
-             (0, Am.e)("ready", Math.max(0, (null !== (Qm = km) && void 0 !== Qm ? Qm : am) - am) / 1e3)
-           }(Xm), cm() || (null !== km && null !== om ? (0, Vm.db)("wasm_core_ready", om) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), mm.target.session && FK(mm.target.session.gameNameWithVariation)), await am, !xm() && !cm()) null === … [truncated]
+         if (jU(cU), hU() || (null !== qU && null !== lU ? (0, KU.kb)("wasm_core_ready", lU) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), UU.target.session && jA(UU.target.session.gameNameWithVariation)), await OK(EU, DU), !pU() && !hU( … [truncated]
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9425` → after: `L8921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8921) · [Before (L9425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9425)

```diff
-           kind: "bQ"
+           kind: "Fp"
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9427-L9654` → after: `L8923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8923) · [Before (L9427-L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9427-L9654)

```diff
-         const em = await async function(mm) {
-           var xm, Qm, am;
-           let {
-             signal: Xm,
-             rejoin: Om = null,
-             early: nm,
-             pageReady: gm
-           } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (null !== Xm && void 0 !== Xm && Xm.aborted) throw new DOMException("the join was left", "AbortError");
-           const Ym = (cm = dy, Km = performance.now(), null !== cm && Km - cm < sn);
-           var cm, Km;
-           dy = null;
-           const ym = new AbortController,
-             em = null !== (xm = null === (Qm = mm.session) || void 0 === Qm ? void 0 : Qm.gameNameWithVariation) && void 0 !== xm ? xm : null;
-           oV(em), VF({
-             controller: ym,
- ... (212 more removed lines; see GitHub link above)
+         const MU = await kK(UU.target, {
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9666` → after: `L8935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8935) · [Before (L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9666)

```diff
-           kind: "bQ"
+           kind: "Fp"
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9672` → after: `L8941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8941) · [Before (L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9672)

```diff
-             console.warn(`${Jc} the cached traffic code could not be dropped`, mm)
+             console.warn(`${kv} the cached traffic code could not be dropped`, UU)
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9676` → after: `L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8945) · [Before (L9676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9676)

```diff
-         if (Gm instanceof cx.b) return Xm(Gm, performance.now() - bm), {
+         if (WU instanceof vp.d) return cU(WU, performance.now() - bU), {
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9706-L9711` → after: `L8975-L9089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8975-L9089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8975-L9089) · [Before (L9706-L9711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9706-L9711)

```diff
-       return mm ? function(mm, xm) {
-         const Qm = mm.room.metadata;
-         if ("object" !== typeof Qm || null === Qm || !("lightingOverride" in Qm)) return;
-         const am = Qm.lightingOverride;
-         return "boolean" === typeof am ? am : null === am ? xm : void 0
-       }(mm, yx.e.get("clientEscMenuOptions").enableLighting) : void 0
+       return UU ? Ic(UU, Mp.e.get("clientEscMenuOptions").enableLighting) : void 0
+     }
+     async function kK(UU) {
+       var pU, aU, EU;
+       let {
+         signal: cU,
+         rejoin: XU = null,
+         early: dU,
+         pageReady: HU
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       if (null !== cU && void 0 !== cU && cU.aborted) throw new DOMException("the join was left", "AbortError");
+       const sU = (hU = HM, DU = performance.now(), null !== hU && DU - hU < hH);
+       var hU, DU;
+       HM = null;
+       const vU = new AbortController,
+         AU = null !== (pU = null === (aU = UU.session) || void 0 === aU ? void 0 : aU.gameNameWithVariation) && void 0 !== pU ? pU : null;
+ ... (99 more added lines; see GitHub link above)
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9727` → after: `L9105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9105) · [Before (L9727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9727)

```diff
-       return (0, OQ.u)(xm), new Promise(((Qm, am) => {
+       return (0, va.w)(pU), new Promise(((aU, EU) => {
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9729` → after: `L9107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9107) · [Before (L9729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9729)

```diff
-           am((0, OQ.h)(xm))
+           EU((0, va.f)(pU))
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9749-L9752` → after: `L9137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9137) · [Before (L9749-L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9749-L9752)

```diff
-       (null !== Ky && JF(), pb(null === mm ? "left" : "replaced"), null === mm && Ze.done(), null === (xm = ge) || void 0 === xm || xm.left(), function() {
-         const mm = Jy;
-         null !== mm && mb(mm, "left")
-       }(), null === vK || vK.left) || (vK.left = !0, null === (Om = (0, Hm.g)()) || void 0 === Om || Om.socketLeft(), (0, Fm.r)({
+       (null !== jn && sV(), XC(null === UU ? "left" : "replaced"), null === UU && pK.done(), null === (pU = GM) || void 0 === pU || pU.left(), JV(), null === NA || NA.left) || (NA.left = !0, null === (XU = (0, Up.j)()) || void 0 === XU || XU.socketLeft(), (0, nU.s)({
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9755` → after: `L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9140) · [Before (L9755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9755)

```diff
-       ey && (0, OQ.l)(ey, new DOMException("the join was left", "AbortError")), oF(null !== mm), null === (Qm = fK) || void 0 === Qm || Qm.leave();
+       Qn && (0, va.i)(Qn, new DOMException("the join was left", "AbortError")), AV(null !== UU), null === (aU = dn) || void 0 === aU || aU.leave();
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9757` → after: `L9142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9142) · [Before (L9757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9757)

```diff
-       null !== mm && Dg.b.setGame(mm.game), AF(null, null !== (am = null === mm || void 0 === mm ? void 0 : mm.controller) && void 0 !== am ? am : null), (0, Jg.d)().leave(Xm), null === nm || void 0 === nm || nm.leave(), null === mm && (PF = !0, tF()), kF(0), (0, Rx.c)()
+       null !== UU && Xs.b.setGame(UU.game), hV(null, null !== (EU = null === UU || void 0 === UU ? void 0 : UU.controller) && void 0 !== EU ? EU : null), (0, hs.c)().leave(cU), null === dU || void 0 === dU || dU.leave(), null === UU && (dV = !0, HV()), vV(0), (0, Ea.g)()
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9761` → after: `L9146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9146) · [Before (L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9761)

```diff
-       return null !== zc && 0 !== (zc.headerWord(ga.gb.LoadSteps) & ga.ub.PlayerBound) && XV() && !Ue.isShown()
+       return null !== TA && 0 !== (TA.headerWord(KE.mb.LoadSteps) & KE.Eb.PlayerBound) && IC() && !AK.isShown()
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9767` → after: `L9152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9152) · [Before (L9767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9767)

```diff
-       return (0, XX.n)(mm, xm - fy, xm - hy)
+       return (0, Kc.p)(UU, pU - DM, pU - vM)
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9791-L9797` → after: `L9176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9176) · [Before (L9791-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9791-L9797)

```diff
-       mm !== Ky && (JF(), null !== Ky && re !== mm && (! function() {
-         try {
-           (0, Kn.n)()
-         } catch (mm) {
-           (0, Kn.M)("frame", mm), console.error(`${Jc} the quality steps stopped`, mm)
-         }
-       }(), null === (am = Je) || void 0 === am || am.left(), Je = null));
+       UU !== jn && (sV(), null !== jn && dK !== UU && (jb(), null === (EU = OM) || void 0 === EU || EU.left(), OM = null));
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9808` → after: `L9187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9187) · [Before (L9808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9808)

```diff
-       return null !== Bc && !ie && null !== xm && !xm.isStopped && (!!Bc(xx.h, 0, (0, xx.B)(mm)) && (ay = !0, 0 === mm || HK || wb(xm, !1, "all"), !0))
+       return null !== AA && !fK && null !== pU && !pU.isStopped && (!!AA(ap.k, 0, (0, ap.A)(UU)) && (zn = !0, 0 === UU || Pn || wb(pU, !1, "all"), !0))
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9813-L9814` → after: `L9192-L9193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9192-L9193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9192-L9193) · [Before (L9813-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9813-L9814)

```diff
-       arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, rX.j)();
-       const Qm = null !== (mm = null === (xm = ty) || void 0 === xm ? void 0 : xm.overflow) && void 0 !== mm ? mm : null;
+       arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, ec.h)();
+       const aU = null !== (UU = null === (pU = wn) || void 0 === pU ? void 0 : pU.overflow) && void 0 !== UU ? UU : null;
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9823-L9832` → after: `L9202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9202) · [Before (L9823-L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9823-L9832)

```diff
-       console.warn(`${Jc} the event buffer refused records in ${xm} frames (categories ${mm})`), ie || (null !== ty ? rF(ty, mm, xm) : null !== ey && function(mm, xm, Qm) {
-         var am;
-         const Xm = function(mm, xm) {
-           return null === mm ? "drop" : mm.activated ? "keep" : 0 !== (xm & ga.V.NetSession) ? "fail" : "drop"
-         }((null === (am = Gy) || void 0 === am ? void 0 : am.join) === mm ? Gy : null, xm);
-         "keep" === Xm ? sy = {
-           mask: xm,
-           frames: Qm
-         } : "fail" === Xm && (0, OQ.l)(mm, new Error("the join's net session was lost to an event overflow"))
-       }(ey, mm, xm))
+       console.warn(`${kv} the event buffer refused records in ${pU} frames (categories ${UU})`), fK || (null !== wn ? KV(wn, UU, pU) : null !== Qn && VV(Qn, UU, pU))
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9843-L9847` → after: `L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9213) · [Before (L9843-L9847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9843-L9847)

```diff
-       const Xm = function(mm, xm, Qm) {
-         if (0 === (mm & ga.V.NetSession)) return "none";
-         const am = null !== xm.rejoinedAt && Qm - xm.rejoinedAt < Gn;
-         return null === xm.rejoin || am ? "fail" : "rejoin"
-       }(xm, mm, performance.now());
+       const cU = vH(pU, UU, performance.now());
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9851-L9860` → after: `L9217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9217) · [Before (L9851-L9860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9851-L9860)

```diff
-         am.outcome = xm ? "rejoined" : "failed", NF(function(mm, xm) {
-           return {
-             code: 0,
-             name: "eventOverflow",
-             reason: "Your game fell behind the server.",
-             canReconnect: mm,
-             automaticallyReconnect: xm,
-             requiresRefresh: !1
-           }
-         }(null !== mm.rejoin, xm), mm.rejoin, xm), bF(), xm && (dy = performance.now())
+         EU.outcome = pU ? "rejoined" : "failed", qV(nH(null !== UU.rejoin, pU), UU.rejoin, pU), aV(), pU && (HM = performance.now())
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9865-L9872` → after: `L9231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9231) · [Before (L9865-L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9865-L9872)

```diff
-       Ie && function(mm, xm) {
-         let {
-           mesh: Qm,
-           worldgen: am,
-           modelPool: Xm
-         } = mm;
-         "landingPage" === xm ? (null === Qm || void 0 === Qm || Qm.stopWorkers(), null === am || void 0 === am || am.stopWorker(), null === Xm || void 0 === Xm || Xm.stopWorkers()) : ((0, yx.k)(xm) || "inGame" === xm) && (null === Qm || void 0 === Qm || Qm.restartWorkers(), null  … [truncated]
-       }({
+       KK && YH({
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9892` → after: `L9251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9251) · [Before (L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9892)

```diff
-         am = null !== (xm = mm.joinOptions.lobbyName) && void 0 !== xm ? xm : null;
+         EU = null !== (pU = UU.joinOptions.lobbyName) && void 0 !== pU ? pU : null;
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9899` → after: `L9258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9258) · [Before (L9899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9899)

```diff
-       return Qm.e(161).then((() => Qm(55899))).then((mm => {
+       return aU.e(161).then((() => aU(56587))).then((UU => {
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9905` → after: `L9264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9264) · [Before (L9905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9905)

```diff
-         console.warn(`${Jc} the cached traffic code could not be dropped`, mm)
+         console.warn(`${kv} the cached traffic code could not be dropped`, UU)
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9925-L9926` → after: `L9284-L9285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9284-L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9284-L9285) · [Before (L9925-L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9925-L9926)

```diff
-       const em = (0, Rm.d)(xm, (0, In.f)(mm));
-       if (console.info(`${Jc} the game's connection closed with code ${xm} (${null!==(nm=em.name)&&void 0!==nm?nm:"unrecognised"})`), xm === am.c.gameOrPluginKick.code || gm || (0, AX.reportDisconnect)(em, mK, {
+       const AU = (0, OU.e)(pU, (0, WH.e)(UU));
+       if (console.info(`${kv} the game's connection closed with code ${pU} (${null!==(dU=AU.name)&&void 0!==dU?dU:"unrecognised"})`), pU === EU.c.gameOrPluginKick.code || HU || (0, Yc.reportDisconnect)(AU, RA, {
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9932` → after: `L9291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9291) · [Before (L9932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9932)

```diff
-           Qm = new Error(`the game's connection closed with code ${xm}`),
+           aU = new Error(`the game's connection closed with code ${pU}`),
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9944` → after: `L9303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9303) · [Before (L9944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9944)

```diff
-       const Fm = em.canReconnect ? cm : null,
+       const nU = AU.canReconnect ? hU : null,
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9965` → after: `L9324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9324) · [Before (L9965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9965)

```diff
-         const Qm = new iQ.e(XX.e, (() => {
+         const aU = new ma.b(Kc.e, (() => {
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9986-L9988` → after: `L9345-L9347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9345-L9347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9345-L9347) · [Before (L9986-L9988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9986-L9988)

```diff
-           console.error(`${Jc} an unwanted-leave listener threw`, cm)
-         } else fx((0, kx.j)(mm, null !== gm, Qm), nm.signal).then((xm => {
-           xm && (null !== gm ? gm() : mm.requiresRefresh && (0, Kx.g)())
+           console.error(`${kv} an unwanted-leave listener threw`, hU)
+         } else Lp((0, Fp.m)(UU, null !== HU, aU), dU.signal).then((pU => {
+           pU && (null !== HU ? HU() : UU.requiresRefresh && (0, Ap.j)())
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10018-L10025` → after: `L9387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9387) · [Before (L10018-L10025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10018-L10025)

```diff
-       IF(function(mm, xm) {
-         return Rg = mm ? {
-           preventMovement: xm
-         } : null, mm ? Hg(xm) : {
-           aux: na.jc.AdEnd,
-           payload: Cg
-         }
-       }(mm, xm))
+       FV(Uh(UU, pU))
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10051` → after: `L9413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9413) · [Before (L10051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10051)

```diff
-       if (mm.readyState === WebSocket.CLOSING || mm.readyState === WebSocket.CLOSED) return console.warn(`${Jc} a closing or closed socket can't be attached`), null;
+       if (UU.readyState === WebSocket.CLOSING || UU.readyState === WebSocket.CLOSED) return console.warn(`${kv} a closing or closed socket can't be attached`), null;
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10053-L10055` → after: `L9415-L9417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9415-L9417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9415-L9417) · [Before (L10053-L10055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10053-L10055)

```diff
-       if (!Xm || Xm.isStopped) return console.warn(`${Jc} no core is running to attach a socket to`), mm.close(), null;
-       if (null === (0, Hm.g)()) return console.warn(`${Jc} the game has not started to attach a socket to`), mm.close(), null;
-       if (pK > na.H) return console.warn(`${Jc} this core has attached all the sockets it can; reload to play on`), mm.close(), null;
+       if (!cU || cU.isStopped) return console.warn(`${kv} no core is running to attach a socket to`), UU.close(), null;
+       if (null === (0, Up.j)()) return console.warn(`${kv} the game has not started to attach a socket to`), UU.close(), null;
+       if (Kn > ME.Q) return console.warn(`${kv} this core has attached all the sockets it can; reload to play on`), UU.close(), null;
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10059` → after: `L9421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9421) · [Before (L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10059)

```diff
-       if (!Ob(Xm, "open", Om, am ? na.hc.Resume : 0)) return mm.close(), null;
+       if (!cb(cU, "open", XU, EU ? ME.wc.Resume : 0)) return UU.close(), null;
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10064-L10065` → after: `L9426-L9427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9426-L9427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9426-L9427) · [Before (L10064-L10065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10064-L10065)

```diff
-         cK: Xm.headerWord(ga.gb.PingSent)
-       }, Cx.d.reset()), Gy = null === ey ? null : {
+         ud: cU.headerWord(KE.mb.PingSent)
+       }, aa.e.reset()), hM = null === Qn ? null : {
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10071-L10075` → after: `L9433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9433) · [Before (L10071-L10075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10071-L10075)

```diff
-           ! function(mm, xm, Qm) {
-             const am = vK !== xm || mm.isStopped ? null : LF(xm, sc);
-             if (null === am) return;
-             am.held.route.onSilent(Qm), xm.detach(), vK = null, zF(mm, xm, sc, "", !0), xm.ws.close()
-           }(Xm, gm, nm)
+           iV(cU, HU, dU)
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10095-L10103` → after: `L9453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9453) · [Before (L10095-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10095-L10103)

```diff
-             gy.lastMessageAt = performance.now(), gy.bytes += Ym.byteLength, gm.token = null !== (Qm = (0, VX.d)(Ym)) && void 0 !== Qm ? Qm : gm.token,
-               function(mm, xm, Qm) {
-                 sV(mm, (() => {
-                   mm.rings.net.writeFrame(xm, Qm) || mm.crash(Ca.o, `a socket frame of ${Qm.byteLength} bytes did not fit the net-in ring`)
-                 }));
-                 const am = mm.rings.net.cursor >= dc;
-                 !wV() && (am || mm.netWrittenSinceFrame >= rc) && wb(mm, !1, document.hidden ? "all" : "budget", !0, "socket");
-                 EV(mm)
-               }(Xm, Om, Ym)
+             Nn.lastMessageAt = performance.now(), Nn.bytes += sU.byteLength, HU.token = null !== (aU = (0, Pc.i)(sU)) && void 0 !== aU ? aU : HU.token, rr(cU, XU, sU)
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10107` → after: `L9457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9457) · [Before (L10107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10107)

```diff
-           am || (0, Vm.db)("wasm_socket_open", performance.now());
+           EU || (0, KU.kb)("wasm_socket_open", performance.now());
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10117` → after: `L9467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9467) · [Before (L10117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10117)

```diff
-       return mm.addEventListener("message", Ym), mm.addEventListener("open", cm), mm.addEventListener("close", Km), vK = gm, null === (xm = (0, Hm.g)()) || void 0 === xm || xm.socketAttached(Om), (0, Fm.r)({
+       return UU.addEventListener("message", sU), UU.addEventListener("open", hU), UU.addEventListener("close", DU), NA = HU, null === (pU = (0, Up.j)()) || void 0 === pU || pU.socketAttached(XU), (0, nU.s)({
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10141` → after: `L9491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9491) · [Before (L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10141)

```diff
-         token: `${am.roomId}:${xm.token}`,
+         token: `${EU.roomId}:${pU.token}`,
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10143` → after: `L9493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9493) · [Before (L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10143)

```diff
-       }), Ob(mm, "close", xm.conn), null === (Qm = (0, Hm.g)()) || void 0 === Qm || Qm.socketDetached(xm.conn), !0
+       }), cb(UU, "close", pU.conn), null === (aU = (0, Up.j)()) || void 0 === aU || aU.socketDetached(pU.conn), !0
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10157-L10158` → after: `L9507-L9508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9507-L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9507-L9508) · [Before (L10157-L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10157-L10158)

```diff
-       if (!Ob(mm, "close", xm.conn, na.J.Held)) return !0;
-       console.warn(`${Jc} the game's connection ${Xm?"went silent":`dropped with code ${Qm}`}, holding it`);
+       if (!cb(UU, "close", pU.conn, ME.W.Held)) return !0;
+       console.warn(`${kv} the game's connection ${cU?"went silent":`dropped with code ${aU}`}, holding it`);
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10164` → after: `L9514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9514) · [Before (L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10164)

```diff
-       return (0, AX.reportDisconnect)((0, Rm.d)(Qm), mK, Km, Xm ? "silent" : void 0), nm.heldConn = xm.conn, nm.dropCode = Qm, nm.pendingHold = {
+       return (0, Yc.reportDisconnect)((0, OU.e)(aU), RA, DU, cU ? "silent" : void 0), dU.heldConn = pU.conn, dU.dropCode = aU, dU.pendingHold = {
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10166` → after: `L9516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9516) · [Before (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10166)

```diff
-         token: `${nm.roomId}:${gm}`,
+         token: `${dU.roomId}:${HU}`,
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10175` → after: `L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9537) · [Before (L10175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10175)

```diff
-       return null === Qm || null === Xm || ie || mm.left || Xm.conn !== mm.conn || null === Om || "" === Om ? null : (0, am.h)(xm) && Qm.resume.canHoldSeat() ? {
+       return null === aU || null === cU || fK || UU.left || cU.conn !== UU.conn || null === XU || "" === XU ? null : (0, EU.g)(pU) && aU.resume.canHoldSeat() ? {
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10185` → after: `L9552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9552) · [Before (L10185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10185)

```diff
-       null === (Qm = (0, Hm.g)()) || void 0 === Qm || Qm.closeGame(mm), (0, Lg.b)().close(mm), xm || (0, Fm.r)({
+       null === (aU = (0, Up.j)()) || void 0 === aU || aU.closeGame(UU), (0, gs.e)().close(UU), pU || (0, nU.s)({
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10193-L10194` → after: `L9591-L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9591-L9592) · [Before (L10193-L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10193-L10194)

```diff
-       const xm = (0, Hm.g)();
-       ie || null === xm || xm.PU(mm) ? ry = null : performance.now() - Xy.pause >= Nc && (Xy.pause = performance.now(), console.warn(`${Jc} the cmd ring had no room for SetPaused(${mm}): written before the next frame`))
+       const pU = (0, Up.j)();
+       fK || null === pU || pU.vI(UU) ? dM = null : performance.now() - Bn.pause >= sA && (Bn.pause = performance.now(), console.warn(`${kv} the cmd ring had no room for SetPaused(${UU}): written before the next frame`))
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10207` → after: `L9609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9609) · [Before (L10207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10207)

```diff
-       mm.heldConn = 0, mm.pendingHold = null, Jy === mm && (Jy = null), mm.route.onDropEnded("left" === xm ? "left" : "lost"), "left" === xm ? mm.resume.leave() : mm.resume.dispose(), 0 === Ty || (null === (Qm = vK) || void 0 === Qm ? void 0 : Qm.conn) !== Ty || "left" === xm &&  … [truncated]
+       UU.heldConn = 0, UU.pendingHold = null, On === UU && (On = null), UU.route.onDropEnded("left" === pU ? "left" : "lost"), "left" === pU ? UU.resume.leave() : UU.resume.dispose(), 0 === XM || (null === (aU = NA) || void 0 === aU ? void 0 : aU.conn) !== XM || "left" === pU &&  … [truncated]
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10236` → after: `L9708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9708) · [Before (L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10236)

```diff
-       (null === Qm || void 0 === Qm ? void 0 : Qm.conn) === mm && (Qm.left = !0, null === (xm = (0, Hm.g)()) || void 0 === xm || xm.socketLeft(), (0, Fm.r)({
+       (null === aU || void 0 === aU ? void 0 : aU.conn) === UU && (aU.left = !0, null === (pU = (0, Up.j)()) || void 0 === pU || pU.socketLeft(), (0, nU.s)({
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10240` → after: `L9712-L9742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9712-L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9712-L9742) · [Before (L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10240)

```diff
-       }), xx.e) : WF())
+       }), ap.g) : uV())
+     }
+ 
+     function ab(UU, pU) {
+       const aU = jn;
+       if (null !== aU && aU !== UU) {
+         const EU = en.get(aU);
+         void 0 !== EU && en.set(UU, {
+           ...EU,
+           endpoint: pU
+         }), dK === aU && (dK = UU), ka(aU, UU), yM.resumed(aU, UU), aU.detach()
+       }
+       DV(UU)
+     }
+ 
+     function Eb(UU, pU, aU) {
+ ... (15 more added lines; see GitHub link above)
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10250` → after: `L9752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9752) · [Before (L10250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10250)

```diff
-         Xm = "open" === xm ? Om.writeOpen(Qm, am) : Om.writeClose(Qm, am), Xm || mm.crash(Ca.o, `a socket ${xm} did not fit the net-in ring`)
+         cU = "open" === pU ? XU.writeOpen(aU, EU) : XU.writeClose(aU, EU), cU || UU.crash(sc.m, `a socket ${pU} did not fit the net-in ring`)
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10274` → after: `L9776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9776) · [Before (L10274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10274)

```diff
-       return (0, ta.y)(mm) && (0, ta.C)(mm)
+       return (0, ZE.z)(UU) && (0, ZE.A)(UU)
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10278-L10281` → after: `L9780-L9783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9780-L9783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9780-L9783) · [Before (L10278-L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10278-L10281)

```diff
-       const Qm = (0, ta.C)(mm),
-         am = Qm ? (0, ta.Wb)() : "",
-         Xm = (0, ta.zb)(am),
-         Om = (0, ta.Db)(am),
+       const aU = (0, ZE.A)(UU),
+         EU = aU ? (0, ZE.Qb)() : "",
+         cU = (0, ZE.Ab)(EU),
+         XU = (0, ZE.Bb)(EU),
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10283` → after: `L9785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9785) · [Before (L10283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10283)

```diff
-         gm = `No WebGPU or WebGL2, and WebGL1 lacks ${mm.missing.join(", ")}`;
+         HU = `No WebGPU or WebGL2, and WebGL1 lacks ${UU.missing.join(", ")}`;
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10286` → after: `L9788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9788) · [Before (L10286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10286)

```diff
-         detail: "" === am ? gm : `${gm}; ${am}`,
+         detail: "" === EU ? HU : `${HU}; ${EU}`,
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10290-L10293` → after: `L9792-L10431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9792-L10431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9792-L10431) · [Before (L10290-L10293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10290-L10293)

```diff
-         facts: {
-           lostInTab: String(xm),
-           lastDrew: zg(),
-           glOnPage: Mg()
+         facts: {
+           lostInTab: String(pU),
+           lastDrew: os(),
+           glOnPage: es()
+         },
+         retries: "unsupported" !== dU && KK,
+         saysBlocked: cU,
+         saysOff: XU
+       }
+     }
+     async function hb(UU, pU, aU) {
+       const {
+         detail: EU,
+         details: cU,
+         facts: XU
+       } = UU;
+ ... (624 more added lines; see GitHub link above)
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10295-L10297` → after: `L10433-L10540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10433-L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10433-L10540) · [Before (L10295-L10297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10295-L10297)

```diff
-         retries: "unsupported" !== nm && Ie,
-         saysBlocked: Xm,
-         saysOff: Om
+         onPackFileFailed: (UU, pU) => {
+           console.warn(`${kv} the texture pack's model file ${UU} failed: the shipped one loads`, pU)
+         },
+         onHeld: UU => {
+           (0, Yc.reportHeldModel)(UU, JU)
+         }
+       });
+       wA = Kp, Kp.setPlaying(null !== jn || null !== Qn);
+       const Vp = new qh.h(yU);
+       qA = Vp, Vp.swap((UU => {
+         const pU = () => {
+           (0, Yc.reportTerrainTextureFailure)(UU, JU)
+         };
+         if (eM) return void pU();
+         const aU = null === UU.url ? void 0 : [UU.url];
+         Rr({
+ ... (92 more added lines; see GitHub link above)
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10300-L10302` → after: `L10581-L10586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10581-L10586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10581-L10586) · [Before (L10300-L10302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10300-L10302)

```diff
-     const cb = "; again after a reload";
- 
-     function Kb() {
+     async function Cb(UU, pU, aU, EU, cU, XU) {
+       var dU;
+       const HU = (0, ZE.hb)(aU);
+       if (null === HU) return UU.crash(gv, new Error(`this ${EU} build has no openRenderer`)), !1;
+       let sU;
+       qM = HU, (0, Ra.f)(HU), ac(HU);
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10304` → after: `L10588-L10604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10588-L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10588-L10604) · [Before (L10304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10304)

```diff
-         vV()
+         var hU, DU, vU, AU;
+         const dU = null !== (hU = null === (DU = CA) || void 0 === DU ? void 0 : DU.pagePreviews()) && void 0 !== hU ? hU : null,
+           nU = null !== (vU = null === (AU = CA) || void 0 === AU ? void 0 : AU.previewModule(aU)) && void 0 !== vU ? vU : null;
+         if (null === dU || null === nU) {
+           null === dU || void 0 === dU || dU.endSession(!1), sU = (0, UE.g)().sampleCount, await (0, ZE.i)(pU, HU, XU, Tb, sU, await cU), Ca.c.noteOpened();
+           const UU = (0, ZE.v)(aU);
+           null === UU && console.warn(`${kv} this ${EU} build has no image registry: sky and model images won't show`), (0, wH.k)(UU)
+         } else {
+           (0, xs.i)() && await (0, Ap.k)();
+           const aU = (0, xs.P)();
+           if (null !== aU) {
+             const pU = (0, BE.g)(HU),
+               EU = `${aU.why}${void 0===pU?"":` (${pU.message})`}`;
+             return UU.crash(Yc.RENDER_RELOAD_SITE, aU.webgpu ? new Error(EU) : new Yc.GraphicsLostError(EU)), !1
+           }
+           sU = await dU.bindSession(nU, pU, (async UU => (0, ZE.J)(HU, gv, XU, UU, Tb, await cU)))
+ ... (1 more added lines; see GitHub link above)
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10306` → after: `L10606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10606) · [Before (L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10306)

```diff
-         console.warn(`${Jc} stopping before the reload threw`, mm)
+         return (0, zE.f)(VU) && !(0, xs.i)() && (0, Yc.noteGlOpenFailure)("webgl1" === EU ? "webgl" : "webgl2", (0, UE.g)().sampleCount > 1), Ab(VU) ? !1 : (UU.crash(gv, VU), !1)
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10310-L10315` → after: `L10615-L10621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10615-L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10615-L10621) · [Before (L10310-L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10310-L10315)

```diff
-     function yb(mm) {
-       console.warn(`${Jc} ${mm}: reloading once more onto the wasm client`), (0, Ng.u)(), hb()
-     }
- 
-     function eb() {
-       return Ie && "address" !== zx.o.reason
+     function rb(UU, pU) {
+       const aU = qA;
+       null === aU || UU.isStopped || aU.restore((UU => {
+         (0, Yc.reportTerrainTextureFailure)(UU, pU)
+       })).then((pU => {
+         !1 !== pU || UU.isStopped ? !0 === pU && console.info(`${kv} terrain textures handed over again after the renderer lost them`) : console.warn(`${kv} the terrain textures couldn't be handed over again: the terrain draws blank`)
+       }))
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10328` → after: `L10646-L10696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10646-L10696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10646-L10696) · [Before (L10328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10328)

```diff
-       return null !== (mm = null === (xm = Cc) || void 0 === xm || null === (Qm = xm.textures) || void 0 === Qm ? void 0 : Qm.files()) && void 0 !== mm ? mm : null
+       return null !== (UU = null === (pU = WA) || void 0 === pU || null === (aU = pU.textures) || void 0 === aU ? void 0 : aU.files()) && void 0 !== UU ? UU : null
+     }
+ 
+     function Rb(UU, pU, EU, cU, XU, dU) {
+       let HU = null,
+         sU = null,
+         hU = !1;
+       const DU = {
+         textures: null,
+         stop: () => {
+           var UU, pU;
+           hU = !0, null === (UU = sU) || void 0 === UU || UU(), null === (pU = HU) || void 0 === pU || pU(), Xs.b.setSettled(null), null !== FA && iK.clear(FA)
+         }
+       };
+       WA = DU, sU = Ib().follow((sU => {
+         null !== sU && Promise.all([aU.e(303), aU.e(64)]).then((() => aU(56620))).then((aU => {
+ ... (35 more added lines; see GitHub link above)
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10333` → after: `L10701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10701) · [Before (L10333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10333)

```diff
-         null !== xm && Promise.all([Promise.all([Qm.e(302), Qm.e(64)]).then((() => Qm(55947))), (0, Ng.Q)()]).then((mm => {
+         null !== pU && Promise.all([Promise.all([aU.e(303), aU.e(64)]).then((() => aU(56636))), (0, xs.$)()]).then((UU => {
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10337-L10339` → after: `L10705-L10707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10705-L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10705-L10707) · [Before (L10337-L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10337-L10339)

```diff
-           const Xm = null === am || (0, ta.y)(am) ? "webgl" : am.backend;
-           Qm(xm, Vg.e, Xm, (mm => {
-             Vg.e.setPageFiles(mm)
+           const cU = null === EU || (0, ZE.z)(EU) ? "webgl" : EU.backend;
+           aU(pU, cs.g, cU, (UU => {
+             cs.g.setPageFiles(UU)
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10342` → after: `L10710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10710) · [Before (L10342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10342)

```diff
-           console.warn(`${Jc} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, xm), mm()
+           console.warn(`${kv} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, pU), UU()
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10348` → after: `L10716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10716) · [Before (L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10348)

```diff
-       console.warn(`${Jc} ${mm}`, xm)
+       console.warn(`${kv} ${UU}`, pU)
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10353` → after: `L10721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10721) · [Before (L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10353)

```diff
-         load: mm => Promise.all([Qm.e(302), Qm.e(79)]).then((() => Qm(55951))).then((xm => {
+         load: UU => Promise.all([aU.e(303), aU.e(79)]).then((() => aU(56640))).then((pU => {
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10359` → after: `L10727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10727) · [Before (L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10359)

```diff
-         store: rQ.e,
+         store: Na.f,
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10380-L10390` → after: `L10748-L10750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10748-L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10748-L10750) · [Before (L10380-L10390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10380-L10390)

```diff
-             Km = await
-           function(mm, xm) {
-             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
-             return new Promise((am => {
-               const Xm = setTimeout((() => {
-                 am(null), mm.then((mm => {
-                   null !== mm && (mm.joinedWithout(), Qm(mm))
-                 }))
-               }), xm);
-               mm.then((mm => {
-                 clearTimeout(Xm), am(mm)
+             DU = await Fh(UU(XU), pU, (UU => {
+               sU === cU && HU() && dU(UU, EU() + pU).catch((UU => {
+                 aU("the texture pack step after the join failed", UU)
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10392-L10397` → after: `L10752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10752) · [Before (L10392-L10397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10392-L10397)

```diff
-             }))
-           }(mm(Om), xm, (mm => {
-             Ym === Xm && gm() && nm(mm, am() + xm).catch((mm => {
-               Qm("the texture pack step after the join failed", mm)
-             }))
-           }));
+             }));
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10400` → after: `L10755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10755) · [Before (L10400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10400)

```diff
-       }((mm => (0, Nx.g)(mm) ? Pb().request() : Pb().forJoin()), uY.d, ub),
+       }((UU => (0, ip.i)(UU) ? Ib().request() : Ib().forJoin()), lh.c, Pb),
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10436` → after: `L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10798) · [Before (L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10436)

```diff
-           frameNowMs: () => HK ? lK : performance.now(),
+           frameNowMs: () => Pn ? Vn : performance.now(),
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10439` → after: `L10801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10801) · [Before (L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10439)

```diff
-             return null !== (mm = null === (xm = fK) || void 0 === xm ? void 0 : xm.reachInJoinedGame()) && void 0 !== mm ? mm : null
+             return null !== (UU = null === (pU = dn) || void 0 === pU ? void 0 : pU.reachInJoinedGame()) && void 0 !== UU ? UU : null
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10443` → after: `L10805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10805) · [Before (L10443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10443)

```diff
-             return null !== (mm = null === (xm = fK) || void 0 === xm ? void 0 : xm.implInJoinedGame()) && void 0 !== mm ? mm : null
+             return null !== (UU = null === (pU = dn) || void 0 === pU ? void 0 : pU.implInJoinedGame()) && void 0 !== UU ? UU : null
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10447` → after: `L10809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10809) · [Before (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10447)

```diff
-             return null !== (mm = null === (xm = zc) || void 0 === xm ? void 0 : xm.shaderPackSpotFrames()) && void 0 !== mm ? mm : null
+             return null !== (UU = null === (pU = TA) || void 0 === pU ? void 0 : pU.shaderPackSpotFrames()) && void 0 !== UU ? UU : null
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10449` → after: `L10811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10811) · [Before (L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10449)

```diff
-           pM: () => rK,
+           vG: () => an,
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10455` → after: `L10817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10817) · [Before (L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10455)

```diff
-             return null !== (mm = null === (xm = bK) || void 0 === xm ? void 0 : xm.takeFailedMeshJobs()) && void 0 !== mm ? mm : 0
+             return null !== (UU = null === (pU = eA) || void 0 === pU ? void 0 : pU.takeFailedMeshJobs()) && void 0 !== UU ? UU : 0
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10471` → after: `L10837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10837) · [Before (L10471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10471)

```diff
-           xW: mm => {
+           nG: UU => {
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10473` → after: `L10839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10839) · [Before (L10473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10473)

```diff
-             return null !== (xm = null === (Qm = jy) || void 0 === Qm || null === (am = Qm.xW) || void 0 === am ? void 0 : am.call(Qm, mm)) && void 0 !== xm ? xm : -1
+             return null !== (pU = null === (aU = qM) || void 0 === aU || null === (EU = aU.nG) || void 0 === EU ? void 0 : EU.call(aU, UU)) && void 0 !== pU ? pU : -1
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10477` → after: `L10843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10843) · [Before (L10477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10477)

```diff
-         console.error(`${Jc} the frame telemetry didn't start`, Om)
+         console.error(`${kv} the frame telemetry didn't start`, XU)
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10484-L10485` → after: `L10850-L10851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10850-L10851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10850-L10851) · [Before (L10484-L10485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10484-L10485)

```diff
-         const Om = py && null !== (Qm = null === (am = zc) || void 0 === am || null === (Xm = am.lastHeader) || void 0 === Xm ? void 0 : Xm.renderPending) && void 0 !== Qm ? Qm : 0;
-         mm && py && null !== zc && (0, Kn.i)() && (0, Kn.p)(zc.headerWord(ga.gb.GpuTimed), zc.headerWord(ga.gb.GpuFrameUs)), (0, Kn.l)(xm, mm, rb() && !(null !== Rg), Om)
+         const XU = CM && null !== (aU = null === (EU = TA) || void 0 === EU || null === (cU = EU.lastHeader) || void 0 === cU ? void 0 : cU.renderPending) && void 0 !== aU ? aU : 0;
+         UU && CM && null !== TA && (0, Sd.h)() && (0, Sd.p)(TA.headerWord(KE.mb.GpuTimed), TA.headerWord(KE.mb.GpuFrameUs)), (0, Sd.l)(pU, UU, ib() && !(null !== ws), XU)
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10487` → after: `L10853-L10865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10853-L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10853-L10865) · [Before (L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10487)

```diff
-         (0, Kn.M)("frame", Om), console.error(`${Jc} the quality steps stopped`, Om)
+         (0, Sd.G)("frame", XU), console.error(`${kv} the quality steps stopped`, XU)
+       }
+     }
+ 
+     function Gb(UU) {
+       var pU;
+       return {
+         inGame: null !== jn || null !== Qn || null !== hM || null !== NA || null !== On,
+         leaving: dV || zn,
+         warming: UU.joinWarming,
+         replay: (0, mU.k)(),
+         previewsDraw: !0 === (null === (pU = CA) || void 0 === pU ? void 0 : pU.pagePreviews().KA),
+         renderPending: CM ? UU.headerWord(KE.mb.RenderPending) : 0
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10492` → after: `L10870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10870) · [Before (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10492)

```diff
-       const xm = (0, Hm.g)();
+       const pU = (0, Up.j)();
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10506` → after: `L10892-L10908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10892-L10908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10892-L10908) · [Before (L10506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10506)

```diff
-       console.error(`${Jc} the frame telemetry threw: it stops`, mm)
+       console.error(`${kv} the frame telemetry threw: it stops`, UU)
+     }
+ 
+     function Qb(UU) {
+       let pU = null;
+       const aU = () => {
+           null !== pU && (clearInterval(pU), pU = null)
+         },
+         EU = () => {
+           var EU;
+           document.hidden ? pU ??= setInterval((() => {
+             fr(UU) || aU()
+           }), hA) : (aU(), null === (EU = oA) || void 0 === EU || EU.wake())
+         };
+       return document.addEventListener("visibilitychange", EU), EU(), () => {
+         aU(), document.removeEventListener("visibilitychange", EU)
+ ... (1 more added lines; see GitHub link above)
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10511-L10512` → after: `L10913-L10914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10913-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10913-L10914) · [Before (L10511-L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10511-L10512)

```diff
-       if ((0, Lg.b)().fire(mm), "message" === mm.type) {
-         if (xy++, mm.DK === na.Rc.ERROR && null !== ey) {
+       if ((0, gs.e)().fire(UU), "message" === UU.type) {
+         if (Zn++, UU.KH === ME.ld.ERROR && null !== Qn) {
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10517` → after: `L10919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10919) · [Before (L10517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10517)

```diff
-           } = (0, Rm.l)((new TextDecoder).decode(mm.payload));
+           } = (0, OU.k)((new TextDecoder).decode(UU.payload));
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10519` → after: `L10921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10921) · [Before (L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10519)

```diff
-         } else if (mm.DK === ga.Wc.ResumeComplete) {
+         } else if (UU.KH === KE.Tc.ResumeComplete) {
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10525-L10558` → after: `L10927-L10930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10927-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10927-L10930) · [Before (L10525-L10558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10525-L10558)

```diff
-       mm.phase === na.N.Left ? Qy = mm.conn : mm.phase === na.N.Activated && (null === (xm = Gy) || void 0 === xm ? void 0 : xm.conn) === mm.conn ? Gy.activated = !0 : mm.phase === na.N.Resumed ? function(mm) {
-         var xm, Qm;
-         Ty = mm;
-         const am = Jy;
-         if (null === am || 0 === am.heldConn || (null === (xm = vK) || void 0 === xm ? void 0 : xm.conn) !== mm || !vK.resume || null === ty) return;
-         console.info(`${Jc} the game resumed on conn ${mm}, waiting for its InitialInfo`);
-         const Xm = am.heldConn;
-         am.heldConn = 0, vK.resume = !1, ty.conn = mm, (null === (Qm = Dy) || void 0 === Qm ? void 0 : Qm.conn) === Xm && (Dy = {
-           conn: mm,
-           info: Dy.info
-         }), Cx.d.apply({
-           shopInfo: null,
-           _shopVersion: wx.d
-         })
-       }(mm.conn) : mm.phase === na.N.Held ? function(mm) {
-         var xm;
- ... (18 more removed lines; see GitHub link above)
+       UU.phase === ME.X.Left ? xn = UU.conn : UU.phase === ME.X.Activated && (null === (pU = hM) || void 0 === pU ? void 0 : pU.conn) === UU.conn ? hM.activated = !0 : UU.phase === ME.X.Resumed ? OV(UU.conn) : UU.phase === ME.X.Held ? GV(UU.conn) : UU.phase === ME.X.Closed && (nu … [truncated]
+       const HU = Object.keys(ME.X).find((pU => ME.X[pU] === UU.phase)),
+         sU = 0 === UU.code ? "" : ` (code ${UU.code})`;
+       console.info(`${kv} conn ${UU.conn}: ${null!==HU&&void 0!==HU?HU:UU.phase}${sU}, ${Zn} raw messages so far`), (null === (cU = jn) || void 0 === cU ? void 0 : cU.conn) !== UU.conn || UU.phase !== ME.X.Left && UU.phase !== ME.X.Closed || DV(null), yn !== UU.conn || UU.phase ! … [truncated]
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10562` → after: `L10934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10934) · [Before (L10562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10562)

```diff
-         (0, Ya.o)(cm, `${Jc} a connection listener threw`)
+         (0, VE.m)(hU, `${kv} a connection listener threw`)
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10568-L10578` → after: `L10940-L10946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10940-L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10940-L10946) · [Before (L10568-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10568-L10578)

```diff
-       if ((0, Ng.g)()) return;
-       (0, Ug.b)(jy);
-       const gm = xm === na.dd.WEBGPU,
-         Ym = am === na.dd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
-         cm = am === na.dd.RESTORE_LOST,
-         Km = (0, Za.m)(jy),
-         ym = gm && "lost" === Ym && function(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, FQ.l)((0, KQ.h)()),
-             Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-           return !("hidden" !== xm || void 0 === mm || !(0, tQ.v)(mm)) && (0, AQ.f)(ZQ, Qm, kQ)
-         }(null === Km || void 0 === Km ? void 0 : Km.message),
+       if ((0, xs.i)()) return;
+       (0, Zs.d)(qM);
+       const HU = pU === ME.xd.WEBGPU,
+         sU = EU === ME.xd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
+         hU = EU === ME.xd.RESTORE_LOST,
+         DU = (0, BE.g)(qM),
+         vU = HU && "lost" === sU && za(null === DU || void 0 === DU ? void 0 : DU.message),
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10581` → after: `L10949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10949) · [Before (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10581)

```diff
-       const bm = gm && !ym ? (0, ta.Hb)(Ym, Xm, Km) : null;
+       const MU = HU && !vU ? (0, ZE.Cb)(sU, cU, DU) : null;
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10584-L10585` → after: `L10952-L10953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10952-L10953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10952-L10953) · [Before (L10584-L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10584-L10585)

```diff
-         const xm = void 0 === Km ? "" : ` (${Km.message})`;
-         return void mm.crash(AX.RENDER_RELOAD_SITE, new Error(`${(0,AX.renderReloadMessage)("webgpu",Ym,Qm)} and ${bm}${xm}`))
+         const pU = void 0 === DU ? "" : ` (${DU.message})`;
+         return void UU.crash(Yc.RENDER_RELOAD_SITE, new Error(`${(0,Yc.renderReloadMessage)("webgpu",sU,aU)} and ${MU}${pU}`))
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10588-L10589` → after: `L10956-L10957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10956-L10957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10956-L10957) · [Before (L10588-L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10588-L10589)

```diff
-       if ("lost" === Ym && (0, Ng.y)(), !gm) {
-         if (Ne.gaveUp(), !(0, zx.j)()) {
+       if ("lost" === sU && (0, xs.H)(), !HU) {
+         if (nK.gaveUp(), !(0, Ua.i)()) {
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10591-L10592` → after: `L10959-L10960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10959-L10960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10959-L10960) · [Before (L10591-L10592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10591-L10592)

```diff
-           const xm = void 0 === Km ? "" : ` (${Km.message})`;
-           return void mm.crash(AX.RENDER_RELOAD_SITE, new AX.GraphicsLostError(`${(0,AX.renderReloadMessage)(Vm,Ym,Qm)} and ${zx.e}${xm}`))
+           const pU = void 0 === DU ? "" : ` (${DU.message})`;
+           return void UU.crash(Yc.RENDER_RELOAD_SITE, new Yc.GraphicsLostError(`${(0,Yc.renderReloadMessage)(KU,sU,aU)} and ${Ua.f}${pU}`))
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10594` → after: `L10962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10962) · [Before (L10594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10594)

```diff
-         console.warn(`${Jc} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
+         console.warn(`${kv} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10596` → after: `L10964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10964) · [Before (L10596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10596)

```diff
-       const Dm = oQ.e.fallback;
+       const VU = Ba.c.fallback;
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10605` → after: `L10973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10973) · [Before (L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10605)

```diff
-         hiddenRestores: oQ.e.restored,
+         hiddenRestores: Ba.c.restored,
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10607-L10608` → after: `L10975-L10976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10975-L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10975-L10976) · [Before (L10607-L10608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10607-L10608)

```diff
-         hiddenRestoreFallback: am === na.dd.LOST || "unshown" === Dm || "no_ground" === Dm ? Dm : null
-       }), (0, Ng.u)();
+         hiddenRestoreFallback: EU === ME.xd.LOST || "unshown" === VU || "no_ground" === VU ? VU : null
+       }), (0, xs.z)();
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10612` → after: `L10980-L10992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10980-L10992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10980-L10992) · [Before (L10612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10612)

```diff
-       (0, em.g)() ? (0, aQ.e)().then(um): um()
+       (0, AU.e)() ? (0, ha.h)().then(bU): bU()
+     }
+ 
+     function yb(UU, pU, aU, EU) {
+       if ("webgpu" !== pU || (0, xs.i)()) return !1;
+       const cU = (0, ZE.Nb)(UU.site, UU.error);
+       return null !== cU && (null !== (0, ZE.Cb)(cU, EU, (0, BE.b)(UU.error)) ? ((0, Yc.countRenderLost)(cU, UU.error, TM), !1) : (Ta.D.reloaded(null, !1), (0, Yc.reportRenderReload)("webgpu", "start_failed" === cU ? 0 : 1, aU, {
+         cause: cU,
+         error: UU.error,
+         context: TM,
+         session: cr(null),
+         hiddenRestores: Ba.c.restored
+       }), kb(), !0))
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10616-L10617` → after: `L10996-L10997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10996-L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10996-L10997) · [Before (L10616-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10616-L10617)

```diff
-       (0, Ng.u)(), we.forget(), null === Ky && null === ey || (0, WX.d)(), queueMicrotask((() => {
-         Kb(), (0, em.g)() && Ue.hold(!0), hb()
+       (0, xs.z)(), MK.forget(), null === jn && null === Qn || (0, dX.f)(), queueMicrotask((() => {
+         Mb(), (0, AU.e)() && AK.hold(!0), ob()
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10623` → after: `L11003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11003) · [Before (L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10623)

```diff
-         (0, aQ.h)().then(Kx.g)
+         (0, ha.k)().then(Ap.j)
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10646-L10857` → after: `L11026-L11027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11026-L11027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11026-L11027) · [Before (L10646-L10857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10646-L10857)

```diff
-         gm && "all" !== am && !document.hidden && VV("backlog", `a shown tab's net-in is ${mm.rings.net.cursor} bytes behind: one frame reads it all`);
-         return function(mm, xm, am, Xm, Om, nm) {
-           var gm, Ym, cm, Km, ym;
-           if (ie) return !1;
-           const em = "animationFrame" === Om && !nm,
-             Fm = performance.now();
-           if (sV(mm, Eb), ie || mm.isStopped) return !1;
-           OV() && EK("modelsIn");
-           RF(), lK = performance.now();
-           const bm = lK;
-           Qy = null, ay = !1, (0, jQ.C)(), null === (gm = AK) || void 0 === gm || gm.beforeFrame(), kn(lK, mm), (0, jQ.v)(lK, Bb), RK = !0;
-           const Dm = xm && XV();
-           var Pm;
-           null !== xK && null !== oQ.e.beforeFrame(xK, lK, "game", Dm) && (null === (Pm = Wy) || void 0 === Pm || Pm(mm));
-           let tm;
-           const Jm = qK;
- ... (196 more removed lines; see GitHub link above)
+         dU && "all" !== aU && !document.hidden && kC("backlog", `a shown tab's net-in is ${UU.rings.net.cursor} bytes behind: one frame reads it all`);
+         return cC(UU, pU, "all" === aU || dU, EU, cU, XU)
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10864` → after: `L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11050) · [Before (L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10864)

```diff
-       console.error(`${Jc} a frame-start listener threw`, mm)
+       console.error(`${kv} a frame-start listener threw`, UU)
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10873` → after: `L11059-L11111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11059-L11111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11059-L11111) · [Before (L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10873)

```diff
-       console.error(`${Jc} a before-frame listener threw`, mm)
+       console.error(`${kv} a before-frame listener threw`, UU)
+     }
+ 
+     function cC(UU, pU, aU, EU, cU, XU) {
+       var dU, HU, sU, hU, DU;
+       if (fK) return !1;
+       const vU = "animationFrame" === cU && !XU,
+         AU = performance.now();
+       if (Dr(UU, aC), fK || UU.isStopped) return !1;
+       ZC() && nn("modelsIn"), QV(), Vn = performance.now();
+       const nU = Vn;
+       xn = null, zn = !1, (0, Oa.U)(), null === (dU = gA) || void 0 === dU || dU.beforeFrame(), aH(Vn, UU), (0, Oa.J)(Vn, EC), Fn = !0;
+       const MU = pU && IC(),
+         KU = MU && UC();
+       var VU;
+       null !== FA && null !== Ba.c.beforeFrame(FA, Vn, "game", MU) && (null === (VU = WM) || void 0 === VU || VU(UU));
+ ... (37 more added lines; see GitHub link above)
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10889-L10890` → after: `L11127-L11128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11127-L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11127-L11128) · [Before (L10889-L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10889-L10890)

```diff
-         bound: 0 !== (gm & ga.ub.PlayerBound),
-         preload: 0 !== (gm & ga.ub.JoinPreload),
+         bound: 0 !== (HU & KE.Eb.PlayerBound),
+         preload: 0 !== (HU & KE.Eb.JoinPreload),
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10892` → after: `L11130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11130) · [Before (L10892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10892)

```diff
-         renderPending: null !== (xm = null === (Qm = am.lastHeader) || void 0 === Qm ? void 0 : Qm.renderPending) && void 0 !== xm ? xm : 0,
+         renderPending: null !== (pU = null === (aU = EU.lastHeader) || void 0 === aU ? void 0 : aU.renderPending) && void 0 !== pU ? pU : 0,
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10896` → after: `L11134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11134) · [Before (L10896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10896)

```diff
-       Ym.bound && null === Ym.wait && console.warn(`${Jc} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, AX.reportFirstViewUnshown)(Te, Xm, Ym, nm, mK), "hidden" !== mm && "pagehide" !== mm || (0, AX.flushCrashReports)(Kx.d)
+       sU.bound && null === sU.wait && console.warn(`${kv} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Yc.reportFirstViewUnshown)(XK, cU, sU, dU, RA), "hidden" !== UU && "pagehide" !== UU || (0, Yc.flushCrashReports)(Ap.d)
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10908` → after: `L11146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11146) · [Before (L10908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10908)

```diff
-       return (0, mX.e)(performance.now()) ? "ad" : "hidden"
+       return (0, vc.c)(performance.now()) ? "ad" : "hidden"
```
