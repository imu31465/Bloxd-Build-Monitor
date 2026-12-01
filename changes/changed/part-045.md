# Changed — Bundle Modifications Report (Part 045 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `45 / 134` (**419** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 044](part-044.md) · [Part 046 →](part-046.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (702 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 461. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2476-L2477` → after: `L2476-L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2476-L2477) · [Before (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2476-L2477)

```diff
-         this.roomStateCallbacks.items.gJ(((ee, Me) => {
-           this.allItems[Me] = ee, (0, CP.m)(this.Ik, Me, [ee.x, ee.y, ee.z], ee.id, {
+         this.roomStateCallbacks.items.ZY(((rr, Lr) => {
+           this.allItems[Lr] = rr, (0, Ot.m)(this.My, Lr, [rr.x, rr.y, rr.z], rr.id, {
```

#### 462. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2480` → after: `L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2480) · [Before (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2480)

```diff
-             Yf: (0, tM.b)(this.Ik).cantPickUpItem(Me),
+             rK: (0, UL.b)(this.My).cantPickUpItem(Lr),
```

#### 463. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2488-L2489` → after: `L2488-L2489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2488-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2488-L2489) · [Before (L2488-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2488-L2489)

```diff
-         })), this.roomStateCallbacks.items.sL(((ee, Me) => {
-           delete this.allItems[Me], this.detach(Me), (0, WP.d)().client.itemDropPrediction.onServerItemRemoved(Me), this.Ik.KJ.hPe(Me, this.Ik.KJ.names.itemState) && this.Ik.KJ.deleteEntity(Me), (0, tM.b)(this.Ik).disposeEntity(Me)
+         })), this.roomStateCallbacks.items.FW(((rr, Lr) => {
+           delete this.allItems[Lr], this.detach(Lr), (0, At.d)().client.itemDropPrediction.onServerItemRemoved(Lr), this.My.vY.qpr(Lr, this.My.vY.names.itemState) && this.My.vY.deleteEntity(Lr), (0, UL.b)(this.My).disposeEntity(Lr)
```

#### 464. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2494-L2495` → after: `L2494-L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2494-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2494-L2495) · [Before (L2494-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2494-L2495)

```diff
-           if (this.Ik.KJ.hPe(ee, "itemState")) {
-             const Be = this.Ik.KJ.getState(ee, "smoothToServerPos");
+           if (this.My.vY.qpr(rr, "itemState")) {
+             const pr = this.My.vY.getState(rr, "smoothToServerPos");
```

#### 465. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2500-L2501` → after: `L2500-L2501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2500-L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2500-L2501) · [Before (L2500-L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2500-L2501)

```diff
-         if (!this.Ik.KJ.hPe(ee, "itemState")) return;
-         const Be = this.Ik.KJ.getState(ee, "itemState");
+         if (!this.My.vY.qpr(rr, "itemState")) return;
+         const pr = this.My.vY.getState(rr, "itemState");
```

#### 466. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2505-L2509` → after: `L2505-L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2505-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2505-L2509) · [Before (L2505-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2505-L2509)

```diff
-         if (!this.Jd) {
-           this.Jd = !0, this.Ik.off("beforeInputs", this.onFrame), this.Ik.off("IK", this.JI), this.queuedSetups.clear(), this.promotedSetups.clear();
-           for (const ee of this.deferredSetups.values()) hM.i.unsubscribe(ee);
-           this.deferredSetups.clear(), this.Ik.KJ.bY(this.Ik.rW, this.Ik.KJ.names.QJ);
-           for (const ee in this.allItems) this.Ik.KJ.deleteEntity(ee), delete this.allItems[ee];
+         if (!this.oB) {
+           this.oB = !0, this.My.off("beforeInputs", this.onFrame), this.My.off("ON", this.sH), this.queuedSetups.clear(), this.promotedSetups.clear();
+           for (const rr of this.deferredSetups.values()) zL.l.unsubscribe(rr);
+           this.deferredSetups.clear(), this.My.vY.rG(this.My.EX, this.My.vY.names.aY);
+           for (const rr in this.allItems) this.My.vY.deleteEntity(rr), delete this.allItems[rr];
```

#### 467. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2511` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2511) · [Before (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2511)

```diff
-           (0, tM.b)(this.Ik).clear();
+           (0, UL.b)(this.My).clear();
```

#### 468. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2521` → after: `L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2521) · [Before (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2521)

```diff
-         Pe = -1 === Me ? ee : ee.slice(0, Me),
+         tr = -1 === Lr ? rr : rr.slice(0, Lr),
```

#### 469. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2535` → after: `L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2535) · [Before (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2535)

```diff
-         ...Object.fromEntries(fP.g.map((ee => {
+         ...Object.fromEntries(st.n.map((rr => {
```

#### 470. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2537-L2538` → after: `L2537-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2537-L2538) · [Before (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2537-L2538)

```diff
-             iN: Me
-           } = (0, YP.c)(ee);
+             cC: Lr
+           } = (0, dt.e)(rr);
```

#### 471. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2550` → after: `L2550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2550) · [Before (L2550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2550)

```diff
-         ...Object.fromEntries(BP.w.map((ee => [(0, ZP.Zb)(ee), dP.c]))),
+         ...Object.fromEntries(pt.r.map((rr => [(0, xt.rc)(rr), Bt.c]))),
```

#### 472. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2710` → after: `L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2710) · [Before (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2710)

```diff
-   41605: (ee, Me, Pe) => {
+   41373: (rr, Lr, tr) => {
```

#### 473. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2712-L2713` → after: `L2712-L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2712-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2712-L2713) · [Before (L2712-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2712-L2713)

```diff
-       c: () => Ee,
-       f: () => Ne
+       b: () => Kr,
+       e: () => Cr
```

#### 474. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2715-L2716` → after: `L2715-L2716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2715-L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2715-L2716) · [Before (L2715-L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2715-L2716)

```diff
-     var Be = Pe(666),
-       fe = Pe(40205);
+     var pr = tr(674),
+       sr = tr(39949);
```

#### 475. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2724-L2726` → after: `L2724-L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2724-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2724-L2726) · [Before (L2724-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2724-L2726)

```diff
-         const Ee = (0, Be.U)(ee),
-           Ne = (0, Be.U)(Me),
-           Qe = (0, Be.U)(Pe),
+         const Kr = (0, pr.db)(rr),
+           Cr = (0, pr.db)(Lr),
+           br = (0, pr.db)(tr),
```

#### 476. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2729` → after: `L2729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2729) · [Before (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2729)

```diff
-           this.lastChunkX = Ee, this.lastChunkY = Ne, this.lastChunkZ = Qe, this.lastChunkId = (0, fe.c)(Ee, Ne, Qe), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, Fe);
+           this.lastChunkX = Kr, this.lastChunkY = Cr, this.lastChunkZ = br, this.lastChunkId = (0, sr.d)(Kr, Cr, br), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, kr);
```

#### 477. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2743` → after: `L2743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2743) · [Before (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2743)

```diff
-   41642: (ee, Me, Pe) => {
+   41409: (rr, Lr, tr) => {
```

#### 478. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2745-L2748` → after: `L2745-L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2745-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2745-L2748) · [Before (L2745-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2745-L2748)

```diff
-       d: () => dM,
-       h: () => TM,
-       l: () => XM,
-       m: () => xM
+       c: () => BL,
+       f: () => dL,
+       g: () => nL,
+       k: () => IL
```

#### 479. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2750-L2769` → after: `L2750-L2769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2750-L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2750-L2769) · [Before (L2750-L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2750-L2769)

```diff
-     var Be = Pe(2588),
-       fe = Pe(10208),
-       Ee = Pe(39187),
-       Ne = Pe(39193),
-       Qe = Pe(1692),
-       Fe = Pe(38853),
-       ge = Pe(41559),
-       Ue = Pe(41553),
-       Ke = Pe(2680),
-       ke = Pe(40352),
-       ie = Pe(41650),
-       de = Pe(1408),
-       me = Pe(340),
-       Oe = Pe(26),
-       Re = Pe(2293),
-       ue = Pe(105),
- ... (4 more removed lines; see GitHub link above)
+     var pr = tr(2587),
+       sr = tr(10196),
+       Kr = tr(38884),
+       Cr = tr(38889),
+       br = tr(1660),
+       kr = tr(38562),
+       Sr = tr(41327),
+       Rr = tr(41314),
+       Nr = tr(2704),
+       yr = tr(40114),
+       qr = tr(41417),
+       Br = tr(1378),
+       ar = tr(375),
+       er = tr(33),
+       Zr = tr(2266),
+       vr = tr(107),
+ ... (4 more added lines; see GitHub link above)
```

#### 480. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2814` → after: `L2814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2814) · [Before (L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2814)

```diff
-         })), `${Me}:${Pe}`
+         })), `${Lr}:${tr}`
```

#### 481. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2817-L2846` → after: `L2817-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2817-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2817-L2846) · [Before (L2817-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2817-L2846)

```diff
-     var ve = Pe(39017),
-       ne = Pe(41652),
-       Ae = Pe(24),
-       ae = Pe(2595),
-       oe = Pe(1551),
-       we = Pe(3520),
-       Je = Pe(5426),
-       Xe = Pe(151),
-       le = Pe(40678),
-       Ge = Pe(40921),
-       Ve = Pe(666),
-       ye = Pe(39010),
-       Le = Pe(11),
-       Ce = Pe(10699),
-       We = Pe(1394),
-       Ye = Pe(219),
- ... (14 more removed lines; see GitHub link above)
+     var fr = tr(38707),
+       ur = tr(41420),
+       Hr = tr(26),
+       Er = tr(2600),
+       Yr = tr(1516),
+       Fr = tr(3638),
+       ir = tr(5568),
+       nr = tr(144),
+       Dr = tr(40382),
+       Tr = tr(40635),
+       Jr = tr(674),
+       Wr = tr(38701),
+       Pr = tr(12),
+       or = tr(10657),
+       Or = tr(1362),
+       Ar = tr(192),
+ ... (14 more added lines; see GitHub link above)
```

#### 482. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2864` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2864) · [Before (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2864)

```diff
-         Se.B.has(ee) ? Me(ee, Pe) : Me(ee, (Me => {
+         xr.z.has(rr) ? Lr(rr, tr) : Lr(rr, (Lr => {
```

#### 483. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2887` → after: `L2887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2887) · [Before (L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2887)

```diff
-     const AM = ["b", 157, 0, 1, 8, "a", 9, 3, 88, 19, 255, "length", 2, 4, "undefined", void 0, 188, "d", 62, 63, 6, "fromCodePoint", 7, 12, "push", 66, "h", "c", "i", 91, 10, "f", 8191, 13, 14, 194, 60, 42, 128, "g", 5, 242, 100, 181, 123, 111, 25, 78, !1, 197, 49, "=", ";", 16, … [truncated]
+     const HL = [2, 0, 1, 118, 3, 207, 139, 7, "e", 6, 5, 8, 255, "length", "undefined", void 0, 168, 235, 63, "fromCodePoint", 12, "push", 24, 40, "b", 206, 98, 137, 230, 91, 192, 8191, 88, 13, 14, "c", "d", "a", 238, 226, "i", 27, 107, 249, !1, null, !0, 54, 205, 133, "f", 225,  … [truncated]
```

#### 484. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2890-L2893` → after: `L2890-L2893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2890-L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2890-L2893) · [Before (L2890-L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2890-L2893)

```diff
-       return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
-         for (JM(ee[AM[11]] = AM[3], ee[AM[5]] = '%DcdpWLBbFieqOYMjkzH~@IC$a`/9S]AQ+?E(.X6_y#J"G^;,5}UKr[gxw78mvN&T1n*=!stVu2ohP34{l>0R|Z<)f:', ee[AM[0]] = "" + (ee[AM[2]] || ""), ee[-AM[1]] = ee[AM[0]].length, ee[AM[1]] = [], ee[-AM[8]] = AM[2], ee[-AM[9]] = AM[2], ee[-AM[7]] = - … [truncated]
-           if (ee[AM[6]] = ee[AM[5]].indexOf(ee[AM[0]][ee[AM[4]]]), ee[AM[6]] !== -AM[3])
-             if (ee[-AM[7]] < AM[2]) ee[-AM[7]] = ee[AM[6]];
+       return rr[HL[13]] = HL[2], typeof vL[rr[HL[1]]] === HL[14] ? vL[rr[HL[1]]] = function(...rr) {
+         for (iL(rr[HL[13]] = HL[2], rr[-HL[5]] = 'qO}UdIa57w1oR2jpxZ9fz~:ST!"Hb(FWY/E4l&DX@<={80yM;rCi6.#Jc_BkA>N`?$LhKvt^[s%Qn3mVPgG])+u*,|e', rr[HL[0]] = "" + (rr[HL[1]] || ""), rr[HL[4]] = rr[HL[0]].length, rr[HL[10]] = [], rr[HL[8]] = HL[1], rr[HL[9]] = HL[1], rr[HL[7]] = -HL … [truncated]
+           if (rr[HL[6]] = rr[-HL[5]].indexOf(rr[HL[0]][rr[-HL[3]]]), rr[HL[6]] !== -HL[2])
+             if (rr[HL[7]] < HL[1]) rr[HL[7]] = rr[HL[6]];
```

#### 485. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2895` → after: `L2895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2895) · [Before (L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2895)

```diff
-               JM(ee[-AM[7]] += ee[AM[6]] * AM[29], ee[-AM[8]] |= ee[-AM[7]] << ee[-AM[9]], ee[-AM[9]] += (ee[-AM[7]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
+               iL(rr[HL[7]] += rr[HL[6]] * HL[29], rr[HL[8]] |= rr[HL[7]] << rr[HL[9]], rr[HL[9]] += (rr[HL[7]] & HL[31]) > HL[32] ? HL[33] : HL[34]);
```

#### 486. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2897-L2901` → after: `L2897-L2901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2897-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2897-L2901) · [Before (L2897-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2897-L2901)

```diff
-                 JM(ee[AM[1]].push(ee[-AM[8]] & AM[10]), ee[-AM[8]] >>= AM[4], ee[-AM[9]] -= AM[4])
-               } while (ee[-AM[9]] > AM[22]);
-               ee[-AM[7]] = -AM[3]
-             } return ee[-AM[7]] > -AM[3] && ee[AM[1]].push((ee[-AM[8]] | ee[-AM[7]] << ee[-AM[9]]) & AM[10]), oM(ee[AM[1]])
-       }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
+                 iL(rr[HL[10]].push(rr[HL[8]] & HL[12]), rr[HL[8]] >>= HL[11], rr[HL[9]] -= HL[11])
+               } while (rr[HL[9]] > HL[7]);
+               rr[HL[7]] = -HL[2]
+             } return rr[HL[7]] > -HL[2] && rr[HL[10]].push((rr[HL[8]] | rr[HL[7]] << rr[HL[9]]) & HL[12]), YL(rr[HL[10]])
+       }(wL[rr[HL[1]]]) : vL[rr[HL[1]]]
```

#### 487. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2904-L2905` → after: `L2904-L2905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2904-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2904-L2905) · [Before (L2904-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2904-L2905)

```diff
-     function oM(ee) {
-       return typeof rM !== AM[14] && rM ? (new rM).decode(new IM(ee)) : typeof DM !== AM[14] && DM ? DM.from(ee).toString("utf-8") : nM(ee)
+     function YL(...rr) {
+       return rr[HL[13]] = HL[2], typeof jL !== HL[14] && jL ? (new jL).decode(new gL(rr[HL[1]])) : typeof cL !== HL[14] && cL ? cL.from(rr[HL[1]]).toString("utf-8") : uL(rr[HL[1]])
```

#### 488. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2916` → after: `L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2916) · [Before (L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2916)

```diff
-         return ee.KJ.Pfe(ee.rW)
+         return rr.vY.csr(rr.EX)
```

#### 489. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2927` → after: `L2927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2927) · [Before (L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2927)

```diff
-             return void(Pe || null !== (Ne = (0, ae.d)().client) && void 0 !== Ne && Ne.isReplayMode() || (ee.KJ.gfe()[Be] = !1))
+             return void(tr || null !== (Cr = (0, Er.d)().client) && void 0 !== Cr && Cr.isReplayMode() || (rr.vY.Fsr()[pr] = !1))
```

#### 490. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2930` → after: `L2930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2930) · [Before (L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2930)

```diff
-           ee.KJ.gfe()[Be] = Pe
+           rr.vY.Fsr()[pr] = tr
```

#### 491. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2936-L2937` → after: `L2936-L2937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2936-L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2936-L2937) · [Before (L2936-L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2936-L2937)

```diff
-         if (!ee.ZD.canCrouch) return;
-         const Me = ee.KJ.gfe();
+         if (!rr.nH.canCrouch) return;
+         const Lr = rr.vY.Fsr();
```

#### 492. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2947` → after: `L2947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2947) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2947)

```diff
-       for (const Be of Se.j) ee.inputs.down.on(Be, (ee => {
+       for (const pr of xr.l) rr.inputs.down.on(pr, (rr => {
```

#### 493. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2961` → after: `L2961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2961) · [Before (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2961)

```diff
-       for (const Be of Se.B) ee.inputs.down.on(Be, (() => {
+       for (const pr of xr.z) rr.inputs.down.on(pr, (() => {
```

#### 494. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2963-L2964` → after: `L2963-L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2963-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2963-L2964) · [Before (L2963-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2963-L2964)

```diff
-         if ((0, ne.e)()) return;
-         if ("replayViewerOpen" === Be) return void Oe.i.cU("replayViewer|requested", "toggle");
+         if ((0, ur.d)()) return;
+         if ("replayViewerOpen" === pr) return void er.l.qN("replayViewer|requested", "toggle");
```

#### 495. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2976` → after: `L2976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2976) · [Before (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2976)

```diff
-             press: () => (Me++, (0, Te.b)() || (Be(Pe), Pe = Me), Me),
+             press: () => (Lr++, (0, dr.c)() || (pr(tr), tr = Lr), Lr),
```

#### 496. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2982` → after: `L2982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2982) · [Before (L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2982)

```diff
-           Pe && xM(de.c.TouchDownFirePrimary), ee ? Ce() : ((0, Ge.g)(), Me().PEe()), Pe || xM(de.c.DownFirePrimary), TM(!0), Qe.click();
+           tr && IL(Br.d.TouchDownFirePrimary), rr ? or() : ((0, Tr.e)(), Lr().xKr()), tr || IL(Br.d.DownFirePrimary), dL(!0), br.click();
```

#### 497. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2993` → after: `L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2993) · [Before (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2993)

```diff
-             }(0, Be.sendColyMessage)(Ke._j, ee)
+             }(0, pr.sendColyMessage)(Nr.sk, rr)
```

#### 498. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2996` → after: `L2996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2996) · [Before (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2996)

```diff
-         Je = new xe.e,
+         ir = new Ir.c,
```

#### 499. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2998` → after: `L2998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R2998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L2998) · [Before (L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L2998)

```diff
-           xe.e.stopRunning();
+           Ir.c.stopRunning();
```

#### 500. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3000` → after: `L3000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3000) · [Before (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3000)

```diff
-           ke.registerClickDownDuration(ee), Me().tfe(), xM(de.c.UpFirePrimary), TM(!1);
+           yr.registerClickDownDuration(rr), Lr().ZKr(), IL(Br.d.UpFirePrimary), dL(!1);
```

#### 501. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3002` → after: `L3002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3002) · [Before (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3002)

```diff
-           (0, Be.sendColyMessage)(Ke.pg, Pe)
+           (0, pr.sendColyMessage)(Nr.Mg, tr)
```

#### 502. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3011` → after: `L3011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3011) · [Before (L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3011)

```diff
-           Me().YKe(), xM(de.c.DownFireSecondary), TM(!0), ee.yPe && !ee.yPe.position && (0, Ue.i)()
+           Lr().Cyr(), IL(Br.d.DownFireSecondary), dL(!0), rr.ztr && !rr.ztr.position && (0, Rr.j)()
```

#### 503. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3014` → after: `L3014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3014) · [Before (L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3014)

```diff
-           Me().hfe(), xM(de.c.UpFireSecondary), TM(!1)
+           Lr().eKr(), IL(Br.d.UpFireSecondary), dL(!1)
```

#### 504. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3022` → after: `L3022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3022) · [Before (L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3022)

```diff
-       const Ce = () => Me().HKe();
+       const or = () => Lr().Ryr();
```

#### 505. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3024` → after: `L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3024) · [Before (L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3024)

```diff
-         (0, Te.b)() || Ce()
+         (0, dr.c)() || or()
```

#### 506. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3027` → after: `L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3027) · [Before (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3027)

```diff
-           (0, Be.sendColyMessage)(Ke.xh, ee, !0)
+           (0, pr.sendColyMessage)(Nr.Zh, rr, !0)
```

#### 507. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3030-L3032` → after: `L3030-L3032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3030-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3030-L3032) · [Before (L3030-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3030-L3032)

```diff
-           (0, Be.sendColyMessage)(Ke.yh, {
-             lg: ee,
-             Gg: KM()
+           (0, pr.sendColyMessage)(Nr.bi, {
+             GS: rr,
+             QS: NL()
```

#### 508. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3047` → after: `L3047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3047) · [Before (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3047)

```diff
-         return ee.physics.testSolid.toString().includes("Tk") || (Me = "b"), Me
+         return rr.physics.testSolid.toString().includes("Nq") || (Lr = "b"), Lr
```

#### 509. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3050` → after: `L3050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3050) · [Before (L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3050)

```diff
-         (0, je.D)() || ee.preventDefault(), (0, je.M)(ee, "inventory", (0, He.e)((0, ae.h)()))
+         (0, Qr.F)() || rr.preventDefault(), (0, Qr.Q)(rr, "inventory", (0, Xr.e)((0, Er.g)()))
```

#### 510. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3053` → after: `L3053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3053) · [Before (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3053)

```diff
-         Oe.i.cU("DropItemKeyPressed", ee)
+         er.l.qN("DropItemKeyPressed", rr)
```

#### 511. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3056` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3056) · [Before (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3056)

```diff
-         kM(ee.KJ.gfe().crouch)
+         yL(rr.vY.Fsr().crouch)
```

#### 512. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3058) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3058)

```diff
-         (0, ve.c)() || "inGame" === Ae.d.get("gameState") && (0, je.I)(Me, me.r.SHOP, !(0, fe.b)(ee.ZD.shopInfo))
+         (0, fr.c)() || "inGame" === Hr.d.get("gameState") && (0, Qr.P)(Lr, ar.o.SHOP, !(0, sr.d)(rr.nH.shopInfo))
```

#### 513. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3060` → after: `L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3060) · [Before (L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3060)

```diff
-         (0, ve.c)() || "inGame" === Ae.d.get("gameState") && (0, je.Q)(Me, (0, MM.e)(ee.ZD), (0, se.y)())
+         (0, fr.c)() || "inGame" === Hr.d.get("gameState") && (0, Qr.U)(Lr, (0, LL.d)(rr.nH), (0, Vr.t)())
```

#### 514. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3062` → after: `L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3062) · [Before (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3062)

```diff
-         Oe.i.cU("showUi", !1)
+         er.l.qN("showUi", !1)
```

#### 515. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3064` → after: `L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3064) · [Before (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3064)

```diff
-         Oe.i.cU("showUi", !0)
+         er.l.qN("showUi", !0)
```

#### 516. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3067` → after: `L3067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3067) · [Before (L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3067)

```diff
-         0 === ee && (ee = 10), Oe.i.cU("setSelectedInventorySlotI", ee - 1), Oe.i.cU("numkeyPressed", ee)
+         0 === rr && (rr = 10), er.l.qN("setSelectedInventorySlotI", rr - 1), er.l.qN("numkeyPressed", rr)
```

#### 517. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3073-L3074` → after: `L3073-L3074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3073-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3073-L3074) · [Before (L3073-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3073-L3074)

```diff
-         const Pe = (0, se.A)();
-         Pe ? (0, je.T)(Me, !0, Pe) : (0, je.M)(Me, "retentionFeatures", !(!ee.ZD._tasks && !ee.ZD._availableLeaderboards))
+         const tr = (0, Vr.v)();
+         tr ? (0, Qr.V)(Lr, !0, tr) : (0, Qr.Q)(Lr, "retentionFeatures", !(!rr.nH._tasks && !rr.nH._availableLeaderboards))
```

#### 518. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3076-L3077` → after: `L3076-L3077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3076-L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3076-L3077) · [Before (L3076-L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3076-L3077)

```diff
-         (0, je.T)(Me, (0, we.d)((0, oe.c)()), (() => {
-           (0, we.k)(ee.KJ.pI(ee.rW))
+         (0, Qr.V)(Lr, (0, Fr.b)((0, Yr.b)()), (() => {
+           (0, Fr.d)(rr.vY.ZH(rr.EX))
```

#### 519. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3080` → after: `L3080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3080) · [Before (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3080)

```diff
-         Oe.i.cU("toggleFullCoordinateOverlay")
+         er.l.qN("toggleFullCoordinateOverlay")
```

#### 520. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3086` → after: `L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3086) · [Before (L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3086)

```diff
-         (0, je.M)(ee, "inviteLink", ue.featureFlags.canUseInviteLinks)
+         (0, Qr.Q)(rr, "inviteLink", vr.featureFlags.canUseInviteLinks)
```

#### 521. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3088` → after: `L3088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3088) · [Before (L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3088)

```diff
-         (0, ve.c)() || Oe.i.cU("YKeyPressed")
+         (0, fr.c)() || er.l.qN("YKeyPressed")
```

#### 522. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3090` → after: `L3090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3090) · [Before (L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3090)

```diff
-         (0, ve.c)() || Oe.i.cU("XKeyPressed")
+         (0, fr.c)() || er.l.qN("XKeyPressed")
```

#### 523. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3092) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3092)

```diff
-         Oe.i.cU("requestEmoteWheelHoldOpen")
+         er.l.qN("requestEmoteWheelHoldOpen")
```

#### 524. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3094` → after: `L3094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3094) · [Before (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3094)

```diff
-         Oe.i.cU("requestEmoteWheelHoldRelease")
+         er.l.qN("requestEmoteWheelHoldRelease")
```

#### 525. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3105` → after: `L3105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3105) · [Before (L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3105)

```diff
-         "inGame" !== Ae.d.get("gameState") || (0, je.v)() || (Oe.i.cU("ctrlCrouchWithoutFullscreen"), ee.preventDefault())
+         "inGame" !== Hr.d.get("gameState") || (0, Qr.v)() || (er.l.qN("ctrlCrouchWithoutFullscreen"), rr.preventDefault())
```

#### 526. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3139-L3140` → after: `L3139-L3140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3139-L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3139-L3140) · [Before (L3139-L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3139-L3140)

```diff
-       const rM = Me => (0, pe.h)(ee, Me),
-         IM = Me => (0, pe.j)(ee, Me),
+       const jL = Lr => (0, mr.k)(rr, Lr),
+         gL = Lr => (0, mr.m)(rr, Lr),
```

#### 527. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3144` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3144) · [Before (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3144)

```diff
-         eM.q.frame(Me, ee.camera.heading, ee.camera.pitch, eM.k.drawn), (0, Ee.h)(ee.camera.heading), (0, Ne.g)(ee.camera.heading), (0, pe.k)(ee, DM, bM), (0, ae.d)().client.triggerGameCallback("onAfterRender", Me, {
+         rL.l.frame(Lr, rr.camera.heading, rr.camera.pitch, rL.g.drawn), (0, Kr.d)(rr.camera.heading), (0, Cr.g)(rr.camera.heading), (0, mr.o)(rr, cL, lL), (0, Er.d)().client.triggerGameCallback("onAfterRender", Lr, {
```

#### 528. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3149-L3150` → after: `L3149-L3150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3149-L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3149-L3150) · [Before (L3149-L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3149-L3150)

```diff
-           tanHalfFovX: (0, pe.b)(ee),
-           tanHalfFovY: Math.tan(ee.SK.iee().fov / 2),
+           tanHalfFovX: (0, mr.d)(rr),
+           tanHalfFovY: Math.tan(rr.PN.nrr().fov / 2),
```

#### 529. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3153` → after: `L3153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3153) · [Before (L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3153)

```diff
-             y: (0, ce.j)()
+             y: (0, Gr.m)()
```

#### 530. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3158-L3161` → after: `L3158-L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3158-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3158-L3161) · [Before (L3158-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3158-L3161)

```diff
-       })), ee.camera.pC = (0, te.startLookDebug)("js"), ee.inputs.dW = te.noteLookDroppedCopy, (0, he.o)("remesh") && (0, PM.j)(ee), ee.on("beforeInputs", (() => {
-         if ((0, ne.e)()) return ee.inputs.i_.dx = 0, void(ee.inputs.i_.dy = 0);
-         if (ee.camera.i_.dx += ee.inputs.i_.dx, ee.camera.i_.dy += ee.inputs.i_.dy, 0 !== ee.inputs.i_.dx || 0 !== ee.inputs.i_.dy) {
-           ee.KJ.getState(ee.rW, "playerCameraAdjustment").lastPointerMove = Date.now()
+       })), rr.camera.hA = (0, Ur.startLookDebug)("js"), rr.inputs.yX = Ur.noteLookDroppedCopy, (0, zr.t)("remesh") && (0, tL.i)(rr), rr.on("beforeInputs", (() => {
+         if ((0, ur.d)()) return rr.inputs.K9.dx = 0, void(rr.inputs.K9.dy = 0);
+         if (rr.camera.K9.dx += rr.inputs.K9.dx, rr.camera.K9.dy += rr.inputs.K9.dy, 0 !== rr.inputs.K9.dx || 0 !== rr.inputs.K9.dy) {
+           rr.vY.getState(rr.EX, "playerCameraAdjustment").lastPointerMove = Date.now()
```

#### 531. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3163` → after: `L3163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3163) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3163)

```diff
-         ee.inputs.i_.dx = 0, ee.inputs.i_.dy = 0
+         rr.inputs.K9.dx = 0, rr.inputs.K9.dy = 0
```

#### 532. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3173` → after: `L3173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3173) · [Before (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3173)

```diff
-           const Me = Ye.e.droppedBlockSize / 2;
+           const Lr = Ar.i.droppedBlockSize / 2;
```

#### 533. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3176-L3177` → after: `L3176-L3177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3176-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3176-L3177) · [Before (L3176-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3176-L3177)

```diff
-       ee.on("IK", (function(Me) {
-         Oe.i.cU("noaTick", Me);
+       rr.on("ON", (function(Lr) {
+         er.l.qN("noaTick", Lr);
```

#### 534. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3179-L3180` → after: `L3179-L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3179-L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3179-L3180) · [Before (L3179-L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3179-L3180)

```diff
-         if (Pe.triggerGameCallback("IK", Me), Pe.isClientGameSessionActive()) try {
-           ge.c.IK(Me)
+         if (tr.triggerGameCallback("ON", Lr), tr.isClientGameSessionActive()) try {
+           Sr.d.ON(Lr)
```

#### 535. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3184` → after: `L3184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3184) · [Before (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3184)

```diff
-         if (!ee.KJ.efe(ee.rW).isAlive) return;
+         if (!rr.vY.jsr(rr.EX).isAlive) return;
```

#### 536. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3186-L3197` → after: `L3186-L3197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3186-L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3186-L3197) · [Before (L3186-L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3186-L3197)

```diff
-           const ee = (0, ae.h)();
-           "number" === typeof ee.ZD.speedMultiplier && "number" === typeof ee.ZD.jumpAmount && (0, Be.sendColyMessage)(Ke.di, {
-             mN: (0, We.d)(ee.ZD.speedMultiplier),
-             ON: (0, We.b)(ee.ZD.jumpAmount),
-             RN: (0, We.d)(ee.ZD.crouchingSpeed),
-             uN: (0, We.d)(ee.ZD.walkingSpeed),
-             ZN: (0, We.d)(ee.ZD.runningSpeed),
-             SN: (0, We.b)(ee.oPe),
-             rN: ee.KJ.iBe(ee.rW).jumpForce,
-             DN: ee.KJ.h_(1).width,
-             bN: ee.KJ.h_(1).height,
-             vN: ee.KJ.Ip(1).vN
+           const rr = (0, Er.g)();
+           "number" === typeof rr.nH.speedMultiplier && "number" === typeof rr.nH.jumpAmount && (0, pr.sendColyMessage)(Nr.Ai, {
+             fC: (0, Or.e)(rr.nH.speedMultiplier),
+             uC: (0, Or.c)(rr.nH.jumpAmount),
+             HC: (0, Or.e)(rr.nH.crouchingSpeed),
+             YC: (0, Or.e)(rr.nH.walkingSpeed),
+             FC: (0, Or.e)(rr.nH.runningSpeed),
+             iC: (0, Or.c)(rr.Xtr),
+             nC: rr.vY.Fpr(rr.EX).jumpForce,
+             DC: rr.vY.A4(1).width,
+             TC: rr.vY.A4(1).height,
+             JC: rr.vY.y_(1).JC
```

#### 537. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3200-L3202` → after: `L3200-L3202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3200-L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3200-L3202) · [Before (L3200-L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3200-L3202)

```diff
-         const fe = ee.KJ.gfe();
-         if ((fe.jump || fe.forward || fe.backward || fe.left || fe.right || fe.sprint) && Oe.i.cU("usedKeyboard"), ee.KJ.yBe(ee.rW) && !0 === ee.ZD.canPickUpItems) {
-           const Me = ee.KJ.pI(ee.rW),
+         const sr = rr.vY.Fsr();
+         if ((sr.jump || sr.forward || sr.backward || sr.left || sr.right || sr.sprint) && er.l.qN("usedKeyboard"), rr.vY.Ksr(rr.EX) && !0 === rr.nH.canPickUpItems) {
+           const Lr = rr.vY.ZH(rr.EX),
```

#### 538. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3204-L3206` → after: `L3204-L3206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3204-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3204-L3206) · [Before (L3204-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3204-L3206)

```diff
-             fe = (0, re.u)(gM);
-           nM[0] = Me[0] - Pe, nM[1] = Me[1] - .6 * fe, nM[2] = Me[2] - Pe, AM[0] = Me[0] + Pe, AM[1] = Me[1] + Ye.e.UR + .6 * fe, AM[2] = Me[2] + Pe;
-           const Ee = ee.KJ.sge(aM, ee.KJ.names.autoRotate),
+             sr = (0, jr.t)(SL);
+           uL[0] = Lr[0] - tr, uL[1] = Lr[1] - .6 * sr, uL[2] = Lr[2] - tr, HL[0] = Lr[0] + tr, HL[1] = Lr[1] + Ar.i.xZ + .6 * sr, HL[2] = Lr[2] + tr;
+           const Kr = rr.vY.eRr(EL, rr.vY.names.autoRotate),
```

#### 539. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3213` → after: `L3213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3213) · [Before (L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3213)

```diff
-               const Me = ee.KJ.getState(ge, "itemState");
+               const Lr = rr.vY.getState(Sr, "itemState");
```

#### 540. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3217` → after: `L3217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3217) · [Before (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3217)

```diff
-               if (Me.Yf) {
+               if (Lr.rK) {
```

#### 541. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3221-L3222` → after: `L3221-L3222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3221-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3221-L3222) · [Before (L3221-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3221-L3222)

```diff
-                   UU: Pe,
-                   iU: fe
+                   uR: tr,
+                   YR: sr
```

#### 542. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3225-L3226` → after: `L3225-L3226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3225-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3225-L3226) · [Before (L3225-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3225-L3226)

```diff
-               const Ee = ee.KJ.getState(Pe, "itemState");
-               if (Ee.Yf && null === fe) continue;
+               const Kr = rr.vY.getState(tr, "itemState");
+               if (Kr.rK && null === sr) continue;
```

#### 543. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3234` → after: `L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3234) · [Before (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3234)

```diff
-                 } = ee.KJ.GBe(ee.rW).pickUpItem({
+                 } = rr.vY.psr(rr.EX).pickUpItem({
```

#### 544. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3241` → after: `L3241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3241) · [Before (L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3241)

```diff
-                 ie = qe.b.pickUp(Ee, ke), Ee.amount -= ke, Ee.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Ee.amount ? de = !0 : Ee.creationTime = Date.now() + NM
+                 qr = Mr.e.pickUp(Kr, yr), Kr.amount -= yr, Kr.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Kr.amount ? Br = !0 : Kr.creationTime = Date.now() + CL
```

#### 545. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3244-L3251` → after: `L3244-L3251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3244-L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3244-L3251) · [Before (L3244-L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3244-L3251)

```diff
-               (0, Be.sendColyMessage)(Ke.th, {
-                 UU: null === fe ? Pe : "",
-                 KU: ke,
-                 kU: Ue.h,
-                 nN: me,
-                 iU: fe
-               }, !0), de && (Qe && Ne.onPickedUpOffline(Pe, me, fe), null === fe && ee.KJ.deleteEntity(Pe));
-               Fe.b.play("pickUp", Ye.e.pickupSoundVol).rate(1 + Math.random() * Ye.e.pickupSoundRateVariation)
+               (0, pr.sendColyMessage)(Nr.Rh, {
+                 uR: null === sr ? tr : "",
+                 HR: yr,
+                 ER: Rr.f,
+                 WC: ar,
+                 YR: sr
+               }, !0), Br && (br && Cr.onPickedUpOffline(tr, ar, sr), null === sr && rr.vY.deleteEntity(tr));
+               kr.c.play("pickUp", Ar.i.pickupSoundVol).rate(1 + Math.random() * Ar.i.pickupSoundRateVariation)
```

#### 546. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3254-L3255` → after: `L3254-L3255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3254-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3254-L3255) · [Before (L3254-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3254-L3255)

```diff
-         if (!ee.KJ.nBe(ee.rW)) return;
-         const Ee = ee.inputs.i_.uBe;
+         if (!rr.vY.Gpr(rr.EX)) return;
+         const Kr = rr.inputs.K9.Wpr;
```

#### 547. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3258` → after: `L3258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3258) · [Before (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3258)

```diff
-           ee.inputs.state["mid-fire"] || ee.inputs.state.Alt || !ee.ZD.useInventory ? (ee.inputs.state["mid-fire"] && Oe.i.cU("requestEmoteWheelClose"), (0, ae.d)().client.cameraController.handleScrollZoom(Me)) : Oe.i.cU("ScrollInventorySlot", Me)
+           rr.inputs.state["mid-fire"] || rr.inputs.state.Alt || !rr.nH.useInventory ? (rr.inputs.state["mid-fire"] && er.l.qN("requestEmoteWheelClose"), (0, Er.d)().client.cameraController.handleScrollZoom(Lr)) : er.l.qN("ScrollInventorySlot", Lr)
```

#### 548. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3261` → after: `L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3261) · [Before (L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3261)

```diff
-         gM = "number" === typeof ee && isFinite(ee) ? ee : QM
+         SL = "number" === typeof rr && isFinite(rr) ? rr : bL
```

#### 549. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3266` → after: `L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3266) · [Before (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3266)

```diff
-       const ee = (0, ae.h)();
+       const rr = (0, Er.g)();
```

#### 550. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3268` → after: `L3268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3268) · [Before (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3268)

```diff
-         for (const Me in Se.s) {
+         for (const Lr in xr.u) {
```

#### 551. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3270` → after: `L3270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3270) · [Before (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3270)

```diff
-           for (const Pe of Se.s[Me]) ee.inputs.bind(Me, Pe)
+           for (const tr of xr.u[Lr]) rr.inputs.bind(Lr, tr)
```

#### 552. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3273-L3274` → after: `L3273-L3274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3273-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3273-L3274) · [Before (L3273-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3273-L3274)

```diff
-     JM(uM = {}, ZM = ["|s@2MwYcYMbvaVbA?d7b", "ue_u(8$]<T#g+pG`8t7r3hm^i8;AH>SCH[=WzN?qBTp?A`:ykD", "p`0r~8pTJkj=bVTz}`,5}xi$V115@(LX]Ck/Lm,Z,ziVq8WJGUvhP!|wok", '{Ur9A;K=qYe1LlNS*?"S,x,{jn(@LWv]', "sd1[z!5ELH?!EsJ`hL/VM(m79N=a7Ok`!N^p", "GCCun2|y&&BF:leHxG*bRXUS)OcL*>$?Tu&hwmMDb … [truncated]
-       JM(ee[AM[11]] = AM[2], ee[AM[5]] = [function() {
+     iL(vL = {}, wL = ["E%LYm%q", "]0Jw$[w5X2:;)4~bd##WdNMO#fIKGrX!|cd5sV#}+BY$|A7D>N@rU[#}U", "Jk630`i5no%3JHPXw(EiVDm@bkxKOA^Wr^vJb", 'vNOHHs3vA7sPI;uEDwLY|n_+QoD1r[n"U`C72', "#U@FW^!4Z9&T3lq{[q", "k$>5PlK9LwWJcUaf=(t^EPDPJ2b;SjN=oYS/,]|SyL~;|l0XpO", "t;raq%}7ZRnrTMwf@^usmCW<A$o … [truncated]
+       var rr, Lr, tr, pr = [function() {
```

#### 553. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3282` → after: `L3282-L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3282-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3282-L3283) · [Before (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3282)

```diff
-       }], ee[AM[3]] = AM[15], ee[AM[12]] = []);
+       }];
+       iL(rr = void 0, Lr = []);
```

#### 554. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3284` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3285) · [Before (L3284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3284)

```diff
-         JM(ee[AM[3]] = Object, ee[AM[12]][AM[24]]("".__proto__.constructor.name))
+         iL(rr = Object, Lr[HL[21]]("".__proto__.constructor.name))
```

#### 555. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3286-L3289` → after: `L3287-L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3287-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3287-L3291) · [Before (L3286-L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3286-L3289)

```diff
-       ee: for (ee[AM[7]] = AM[2]; ee[AM[7]] < ee[AM[5]][AM[11]]; ee[AM[7]]++) try {
-         for (ee[AM[3]] = ee[AM[5]][ee[AM[7]]](), ee[AM[13]] = AM[2]; ee[AM[13]] < ee[AM[12]][AM[11]]; ee[AM[13]]++)
-           if (typeof ee[AM[3]][ee[AM[12]][ee[AM[13]]]] === AM[14]) continue ee;
-         return ee[AM[3]]
+       rr: for (tr = HL[1]; tr < pr[HL[13]]; tr++) try {
+         var sr;
+         for (rr = pr[tr](), sr = HL[1]; sr < Lr[HL[13]]; sr++)
+           if (typeof rr[Lr[sr]] === HL[14]) continue rr;
+         return rr
```

#### 556. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3291-L3293` → after: `L3293-L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3293-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3293-L3295) · [Before (L3291-L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3291-L3293)

```diff
-       return ee[AM[3]] || this
-     }() || {}, rM = SM.TextDecoder, IM = SM.Uint8Array, DM = SM.jU, bM = SM.String || String, vM = SM.Array || Array, nM = function(...ee) {
-       return JM(ee[AM[11]] = AM[2], ee[AM[5]] = new vM(AM[38]), ee[AM[25]] = bM[AM[21]] || bM.fromCharCode, ee[-AM[16]] = []),
+       return rr || this
+     }() || {}, jL = xL.TextDecoder, gL = xL.Uint8Array, cL = xL.BN, lL = xL.String || String, fL = xL.Array || Array, uL = function(...rr) {
+       return iL(rr[HL[13]] = HL[1], rr[-HL[22]] = new fL(128), rr[HL[23]] = lL[HL[19]] || lL.fromCharCode, rr[HL[16]] = []),
```

#### 557. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3295-L3296` → after: `L3297-L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3297-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3297-L3298) · [Before (L3295-L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3295-L3296)

```diff
-           for (JM(Me[AM[11]] = AM[3], Me[AM[5]] = AM[15], Me[-AM[18]] = AM[15], Me[AM[7]] = Me[AM[2]][AM[11]], ee[-AM[16]][AM[11]] = AM[2]), Me[AM[17]] = AM[2]; Me[AM[17]] < Me[AM[7]];) JM(Me[-AM[18]] = Me[AM[2]][Me[AM[17]]++], Me[-AM[18]] <= 127 ? Me[AM[5]] = Me[-AM[18]] : Me[-A … [truncated]
-           return ee[-AM[16]].join("")
+           for (iL(Lr[HL[13]] = HL[2], Lr[HL[2]] = HL[15], Lr[HL[0]] = HL[15], Lr[HL[4]] = Lr[HL[1]][HL[13]], rr[HL[16]][HL[13]] = HL[1]), Lr[-HL[17]] = HL[1]; Lr[-HL[17]] < Lr[HL[4]];) iL(Lr[HL[0]] = Lr[HL[1]][Lr[-HL[17]]++], Lr[HL[0]] <= 127 ? Lr[HL[2]] = Lr[HL[0]] : Lr[HL[0]] < … [truncated]
+           return rr[HL[16]].join("")
```

#### 558. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3298-L3326` → after: `L3300-L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3300-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3300-L3305) · [Before (L3298-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3298-L3326)

```diff
-     }()), aM(84), JM(RM = (...ee) => {
-       JM(ee[AM[11]] = AM[3], ee[AM[3]] = AM[2]);
-       for (const Me in ee[AM[2]]) ee[AM[3]]++;
-       return ee[AM[3]]
-     }, OM = (...ee) => {
-       function Me(...ee) {
-         return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
-           for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'F7aqZ"Lml9}D*no<AHfWBu/v|#)~X.:CK;ri>y%?Q^{cM@4SOe,xRk$tEJhY6=gNsV32[+_T(pwd&U!I58`]PGz0bj1', ee[AM[37]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[AM[37]].length, ee[AM[42]] = [], ee[AM[40]] = AM[2], ee[AM[41]] = AM[2], ee[AM[39]] … [truncated]
-             if (ee[-AM[38]] = ee[AM[3]].indexOf(ee[AM[37]][ee[AM[4]]]), ee[-AM[38]] !== -AM[3])
-               if (ee[AM[39]] < AM[2]) ee[AM[39]] = ee[-AM[38]];
-               else {
-                 JM(ee[AM[39]] += ee[-AM[38]] * AM[29], ee[AM[40]] |= ee[AM[39]] << ee[AM[41]], ee[AM[41]] += (ee[AM[39]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
-                 do {
-                   JM(ee[AM[42]].push(ee[AM[40]] & AM[10]), ee[AM[40]] >>= AM[4], ee[AM[41]] -= AM[4])
-                 } while (ee[AM[41]] > AM[22]);
-                 ee[AM[39]] = -AM[3]
- ... (13 more removed lines; see GitHub link above)
+     }()), iL(ZL = (...rr) => {
+       iL(rr[HL[13]] = HL[2], rr[HL[37]] = HL[1]);
+       for (const Lr in rr[HL[1]]) rr[HL[37]]++;
+       return rr[HL[37]]
+     }, eL = () => {
+       if (RL++ === HL[10]) {
```

#### 559. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3328-L3340` → after: `L3307-L3311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3307-L3311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3307-L3311) · [Before (L3328-L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3328-L3340)

```diff
-           function Pe(...ee) {
-             if (ee[AM[11]] = AM[3], !ee[AM[2]]) return -AM[3];
-             const Me = Pe(ee[AM[2]].left),
-               Be = Pe(ee[AM[2]].right),
-               fe = Math.abs(Me - Be);
-             if (Me === 1 / 0 || Be === 1 / 0 || fe > AM[3]) return 1 / 0;
-             return Math.max(Me, Be) + AM[3]
-           }
-           ee[AM[11]] = AM[2], window[Me(89) + Me(90) + function(...ee) {
-             return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
-               for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = '31&);y,>_}~?u9+/x8d![FL.4ic*Y752ZRk#fwb@At=WJC]HrgjSMaV:m%^(<`|KesGQnUpqBh0PEvlIN"z6XD${OTo', ee[AM[0]] = "" + (ee[AM[2]] || ""), ee[AM[44]] = ee[AM[0]].length, ee[-AM[47]] = [], ee[AM[45]] = AM[2], ee[AM[46]] = AM[2], ee[AM[ … [truncated]
-                 if (ee[AM[6]] = ee[AM[3]].indexOf(ee[AM[0]][ee[AM[4]]]), ee[AM[6]] !== -AM[3])
-                   if (ee[AM[1]] < AM[2]) ee[AM[1]] = ee[AM[6]];
+           function Lr(rr) {
+             return typeof vL[rr] === HL[14] ? vL[rr] = function(...rr) {
+               for (iL(rr[HL[13]] = HL[2], rr[HL[39]] = 'KyC"RV?}SEUZa@1z43(xb!wBQ=/,GDg`+jm8*t{&5qvL6c]$knr_PO^eF[T>0fN%:.7|~IJuMXloY<#)WpAd;2i9hHs', rr[HL[24]] = "" + (rr[HL[1]] || ""), rr[HL[35]] = rr[HL[24]].length, rr[HL[36]] = [], rr[-HL[42]] = HL[1], rr[-HL[43]] = HL[1], rr … [truncated]
+                 if (rr[HL[40]] = rr[HL[39]].indexOf(rr[HL[24]][rr[-HL[38]]]), rr[HL[40]] !== -HL[2])
+                   if (rr[HL[41]] < HL[1]) rr[HL[41]] = rr[HL[40]];
```

#### 560. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3342` → after: `L3313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3313) · [Before (L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3342)

```diff
-                     JM(ee[AM[1]] += ee[AM[6]] * AM[29], ee[AM[45]] |= ee[AM[1]] << ee[AM[46]], ee[AM[46]] += (ee[AM[1]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
+                     iL(rr[HL[41]] += rr[HL[40]] * HL[29], rr[-HL[42]] |= rr[HL[41]] << rr[-HL[43]], rr[-HL[43]] += (rr[HL[41]] & HL[31]) > HL[32] ? HL[33] : HL[34]);
```

#### 561. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3344-L3349` → after: `L3315-L3330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3315-L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3315-L3330) · [Before (L3344-L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3344-L3349)

```diff
-                       JM(ee[-AM[47]].push(ee[AM[45]] & AM[10]), ee[AM[45]] >>= AM[4], ee[AM[46]] -= AM[4])
-                     } while (ee[AM[46]] > AM[22]);
-                     ee[AM[1]] = -AM[3]
-                   } return ee[AM[1]] > -AM[3] && ee[-AM[47]].push((ee[AM[45]] | ee[AM[1]] << ee[AM[46]]) & AM[10]), oM(ee[-AM[47]])
-             }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
-           }(AM[29]) + "_"] = {
+                       iL(rr[HL[36]].push(rr[-HL[42]] & HL[12]), rr[-HL[42]] >>= HL[11], rr[-HL[43]] -= HL[11])
+                     } while (rr[-HL[43]] > HL[7]);
+                     rr[HL[41]] = -HL[2]
+                   } return rr[HL[41]] > -HL[2] && rr[HL[36]].push((rr[-HL[42]] | rr[HL[41]] << rr[-HL[43]]) & HL[12]), YL(rr[HL[36]])
+             }(wL[rr]) : vL[rr]
+           }
+ 
+           function tr(rr) {
+             if (!rr) return -HL[2];
+             const Lr = tr(rr.left),
+               pr = tr(rr.right),
+               sr = Math.abs(Lr - pr);
+             if (Lr === 1 / 0 || pr === 1 / 0 || sr > HL[2]) return 1 / 0;
+             return Math.max(Lr, pr) + HL[2]
+           }
+           rr[HL[13]] = HL[1], window[Lr(110) + Lr(111) + Lr(112) + "_"] = {
```

#### 562. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3351` → after: `L3332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3332) · [Before (L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3351)

```diff
-               ee[AM[11]] = AM[3];
+               rr[HL[13]] = HL[2];
```

#### 563. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3353` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3334) · [Before (L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3353)

```diff
-               for (let Pe of ee[AM[2]].replace(/[^w]/g, "").toLowerCase()) Me[Pe] = Me[Pe] + AM[3] || AM[3];
+               for (let tr of rr[HL[1]].replace(/[^w]/g, "").toLowerCase()) Lr[tr] = Lr[tr] + HL[2] || HL[2];
```

#### 564. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3356-L3359` → after: `L3337-L3339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3337-L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3337-L3339) · [Before (L3356-L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3356-L3359)

```diff
-             isAnagrams: function(...ee) {
-               ee[AM[11]] = AM[12];
-               const Me = buildCharMap(ee[AM[2]]),
-                 Pe = buildCharMap(ee[AM[3]]);
+             isAnagrams: function(rr, Lr) {
+               const tr = buildCharMap(rr),
+                 pr = buildCharMap(Lr);
```

#### 565. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3361-L3362` → after: `L3341-L3342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3341-L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3341-L3342) · [Before (L3361-L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3361-L3362)

```diff
-                 if (Me[Be] !== Pe[Be]) return AM[48];
-               return Object.keys(Me).length !== Object.keys(Pe).length ? AM[48] : AM[60]
+                 if (tr[sr] !== pr[sr]) return HL[44];
+               return Object.keys(tr).length !== Object.keys(pr).length ? HL[44] : HL[46]
```

#### 566. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3365` → after: `L3345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3345) · [Before (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3365)

```diff
-               return ee[AM[11]] = AM[3], Pe(ee[AM[2]]) !== 1 / 0
+               return rr[HL[13]] = HL[2], tr(rr[HL[1]]) !== 1 / 0
```

#### 567. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3370-L3393` → after: `L3350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3350) · [Before (L3370-L3393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3370-L3393)

```diff
-         if (Me(AM[8]) in wM && Pe(), (0, Ze.q)()) {
-           function Be(...ee) {
-             for (JM(ee[AM[11]] = AM[3], ee[AM[5]] = '<~CvY/hHw#74qWFiaZ;^5b@gO$fS*V]k%UR=DEd>Q1:6&Lj9l(`GMx2NmA.0oK!?PnB"3y}eu[pXJs+{|8zT,Ir_)tc', ee[-AM[49]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[-AM[49]].length, ee[AM[13]] = [], ee[AM[40]] = AM[2], ee[AM[20]] = AM[2], ee[-AM … [truncated]
-               if (ee[AM[28]] = ee[AM[5]].indexOf(ee[-AM[49]][ee[AM[4]]]), ee[AM[28]] !== -AM[3])
-                 if (ee[-AM[50]] < AM[2]) ee[-AM[50]] = ee[AM[28]];
-                 else {
-                   JM(ee[-AM[50]] += ee[AM[28]] * AM[29], ee[AM[40]] |= ee[-AM[50]] << ee[AM[20]], ee[AM[20]] += (ee[-AM[50]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
-                   do {
-                     JM(ee[AM[13]].push(ee[AM[40]] & AM[10]), ee[AM[40]] >>= AM[4], ee[AM[20]] -= AM[4])
-                   } while (ee[AM[20]] > AM[22]);
-                   ee[-AM[50]] = -AM[3]
-                 } return ee[-AM[50]] > -AM[3] && ee[AM[13]].push((ee[AM[40]] | ee[-AM[50]] << ee[AM[20]]) & AM[10]), oM(ee[AM[13]])
-           }
- 
-           function fe(...ee) {
-             return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = Be(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
- ... (8 more removed lines; see GitHub link above)
+         EL(109) in FL && rr(), (0, wr.o)() && (0, yr[HL[24]])("4 "), wr.n || (RL = HL[1])
```

#### 568. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3397-L3400` → after: `L3354-L3359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3354-L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3354-L3359) · [Before (L3397-L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3397-L3400)

```diff
-         return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
-           for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'Y6uHg=ilN1KC(MQ?GLvS/T;UafW)Jtp!E3Xs[A,n9~2:_|FowbP0%O]k>ed{zRDhB@"IxqVZmr75j#^*48&$y.}`<+c', ee[AM[55]] = "" + (ee[AM[2]] || ""), ee[-AM[56]] = ee[AM[55]].length, ee[AM[59]] = [], ee[AM[40]] = AM[2], ee[-AM[58]] = AM[2], ee[-AM[ … [truncated]
-             if (ee[AM[6]] = ee[AM[3]].indexOf(ee[AM[55]][ee[AM[4]]]), ee[AM[6]] !== -AM[3])
-               if (ee[-AM[57]] < AM[2]) ee[-AM[57]] = ee[AM[6]];
+         return rr[HL[13]] = HL[2], typeof vL[rr[HL[1]]] === HL[14] ? vL[rr[HL[1]]] = function(rr) {
+           var Lr, tr, pr, sr, Kr, Cr, br;
+           for (iL(Lr = "" + (rr || ""), tr = Lr.length, pr = [], sr = HL[1], Kr = HL[1], Cr = -HL[2]), br = HL[1]; br < tr; br++) {
+             var kr = 'Dn3PT<9f$+Y>LHUvI.W`:6t}mh,"#]1eJi)0k%cx*&=[{?EbCNQZBVAKSrlOFgMoaRqjGXpdzw|;u~_^y@427(/!58s'.indexOf(Lr[br]);
+             if (kr !== -HL[2])
+               if (Cr < HL[1]) Cr = kr;
```

#### 569. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3402` → after: `L3361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3361) · [Before (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3402)

```diff
-                 JM(ee[-AM[57]] += ee[AM[6]] * AM[29], ee[AM[40]] |= ee[-AM[57]] << ee[-AM[58]], ee[-AM[58]] += (ee[-AM[57]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
+                 iL(Cr += kr * HL[29], sr |= Cr << Kr, Kr += (Cr & HL[31]) > HL[32] ? HL[33] : HL[34]);
```

#### 570. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3404-L3437` → after: `L3363-L3369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3363-L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3363-L3369) · [Before (L3404-L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3404-L3437)

```diff
-                   JM(ee[AM[59]].push(ee[AM[40]] & AM[10]), ee[AM[40]] >>= AM[4], ee[-AM[58]] -= AM[4])
-                 } while (ee[-AM[58]] > AM[22]);
-                 ee[-AM[57]] = -AM[3]
-               } return ee[-AM[57]] > -AM[3] && ee[AM[59]].push((ee[AM[40]] | ee[-AM[57]] << ee[-AM[58]]) & AM[10]), oM(ee[AM[59]])
-         }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
-       }
-       if (aM(93) in wM && function() {
-           var ee, Me, Pe, Be = function(...Me) {
-             return JM(Me[AM[11]] = AM[3], Me[AM[3]] = []), (Me[AM[2]] === AM[3] || Me[AM[2]] >= AM[13]) && ee(Me[AM[3]], [], Me[AM[2]], AM[2]), Me[AM[3]]
-           };
-           JM(ee = function(...Be) {
-             for (Be[AM[11]] = AM[13], Be[AM[13]] = Be[AM[7]]; Be[AM[13]] < Be[AM[12]]; Be[AM[13]]++) {
-               if (Be[AM[3]].length !== Be[AM[13]]) return;
-               for (Be[AM[40]] = AM[2]; Be[AM[40]] < Be[AM[12]]; Be[AM[40]]++) Pe(Be[AM[3]], [Be[AM[13]], Be[AM[40]]]) && (JM(Be[AM[3]].push([Be[AM[13]], Be[AM[40]]]), ee(Be[AM[2]], Be[AM[3]], Be[AM[12]], Be[AM[13]] + AM[3])), Be[AM[3]].length === Be[AM[12]] && Be[AM[2]].push(Me(B … [truncated]
-             }
-           }, Me = function(ee) {
- ... (18 more removed lines; see GitHub link above)
+                   iL(pr.push(sr & HL[12]), sr >>= HL[11], Kr -= HL[11])
+                 } while (Kr > HL[7]);
+                 Cr = -HL[2]
+               }
+           }
+           return Cr > -HL[2] && pr.push((sr | Cr << Kr) & HL[12]), YL(pr)
+         }(wL[rr[HL[1]]]) : vL[rr[HL[1]]]
```

#### 571. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3439-L3440` → after: `L3371-L3387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3371-L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3371-L3387) · [Before (L3439-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3439-L3440)

```diff
-       const Pe = window[Me(96)];
-       if (typeof Pe !== Me(97) + "on" || ee instanceof Pe || (0, Le.H)(ee)) {
+       if (Lr(113) + "r" in FL && function(...rr) {
+           var Lr;
+           iL(rr[HL[13]] = HL[1], Lr = function(...rr) {
+             iL(rr[HL[13]] = HL[2], this.Ky = rr[HL[1]], this.length = HL[1], this.map = {}, this.head = HL[45], this.tail = HL[45])
+           }, Lr.prototype.get = function(...rr) {
+             var Lr;
+             return iL(rr[HL[13]] = HL[2], Lr = this.map[rr[HL[1]]]), Lr ? (this.remove(Lr), this.insert(Lr.key, Lr.val), Lr.val) : -HL[2]
+           }, Lr.prototype.put = function(...rr) {
+             iL(rr[HL[13]] = HL[0], this.map[rr[HL[1]]] ? (this.remove(this.map[rr[HL[1]]]), this.insert(rr[HL[1]], rr[HL[2]])) : this.length === this.Ky ? (this.remove(this.head), this.insert(rr[HL[1]], rr[HL[2]])) : (this.insert(rr[HL[1]], rr[HL[2]]), this.length++))
+           }, Lr.prototype.remove = function(...rr) {
+             iL(rr[HL[13]] = HL[2], rr[HL[37]] = rr[HL[1]].prev, rr[HL[0]] = rr[HL[1]].next), rr[HL[0]] && (rr[HL[0]].prev = rr[HL[37]]), rr[HL[37]] && (rr[HL[37]].next = rr[HL[0]]), this.head === rr[HL[1]] && (this.head = rr[HL[0]]), this.tail === rr[HL[1]] && (this.tail = rr[HL[ … [truncated]
+           }, Lr.prototype.insert = function(...rr) {
+             iL(rr[HL[13]] = HL[0], rr[HL[0]] = new List(rr[HL[1]], rr[HL[2]]), this.tail ? (this.tail.next = rr[HL[0]], rr[HL[0]].prev = this.tail, this.tail = rr[HL[0]]) : (this.tail = rr[HL[0]], this.head = rr[HL[0]]), this.map[rr[HL[1]]] = rr[HL[0]])
+           }, console.log(Lr))
+         }(), (arguments[Lr(114)] > HL[2] && arguments[HL[2]] !== HL[15] ? arguments[HL[2]] : HL[44]) && (0, hr[HL[52]])(rr)) return;
+       const tr = window[Lr(115)];
+ ... (1 more added lines; see GitHub link above)
```

#### 572. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3442-L3444` → after: `L3389-L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3389-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3389-L3391) · [Before (L3442-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3442-L3444)

```diff
-           for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'xF1(Zb4EDO]0JSL2CtKWj?k7su}gHYX9$NoVzGfTl=d*B3i&I@ca!~_"6n5mvyQUe/`p{[#.%h,q8r)A;PMwR:^+|<>', ee[AM[65]] = "" + (ee[AM[2]] || ""), ee[-AM[67]] = ee[AM[65]].length, ee[AM[69]] = [], ee[AM[54]] = AM[2], ee[AM[68]] = AM[2], ee[AM[39 … [truncated]
-             if (ee[AM[6]] = ee[AM[3]].indexOf(ee[AM[65]][ee[-AM[66]]]), ee[AM[6]] !== -AM[3])
-               if (ee[AM[39]] < AM[2]) ee[AM[39]] = ee[AM[6]];
+           for (iL(rr[HL[13]] = HL[2], rr[HL[37]] = 'D/S6;@kGE!pzKO3ul)~`r<8Y1sT{#$fB"^h_Z:X|P}cvL7*.ewn(b[Wd5?ayqm4F]=29tg0N%oAxHiUMV,&+J>IRCjQ', rr[HL[0]] = "" + (rr[HL[1]] || ""), rr[HL[48]] = rr[HL[0]].length, rr[HL[51]] = [], rr[HL[10]] = HL[1], rr[HL[50]] = HL[1], rr[HL[7]]  … [truncated]
+             if (rr[-HL[49]] = rr[HL[37]].indexOf(rr[HL[0]][rr[-HL[43]]]), rr[-HL[49]] !== -HL[2])
+               if (rr[HL[7]] < HL[1]) rr[HL[7]] = rr[-HL[49]];
```

#### 573. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3446` → after: `L3393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3393) · [Before (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3446)

```diff
-                 JM(ee[AM[39]] += ee[AM[6]] * AM[29], ee[AM[54]] |= ee[AM[39]] << ee[AM[68]], ee[AM[68]] += (ee[AM[39]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
+                 iL(rr[HL[7]] += rr[-HL[49]] * HL[29], rr[HL[10]] |= rr[HL[7]] << rr[HL[50]], rr[HL[50]] += (rr[HL[7]] & HL[31]) > HL[32] ? HL[33] : HL[34]);
```

#### 574. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3448-L3451` → after: `L3395-L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3395-L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3395-L3398) · [Before (L3448-L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3448-L3451)

```diff
-                   JM(ee[AM[69]].push(ee[AM[54]] & AM[10]), ee[AM[54]] >>= AM[4], ee[AM[68]] -= AM[4])
-                 } while (ee[AM[68]] > AM[22]);
-                 ee[AM[39]] = -AM[3]
-               } return ee[AM[39]] > -AM[3] && ee[AM[69]].push((ee[AM[54]] | ee[AM[39]] << ee[AM[68]]) & AM[10]), oM(ee[AM[69]])
+                   iL(rr[HL[51]].push(rr[HL[10]] & HL[12]), rr[HL[10]] >>= HL[11], rr[HL[50]] -= HL[11])
+                 } while (rr[HL[50]] > HL[7]);
+                 rr[HL[7]] = -HL[2]
+               } return rr[HL[7]] > -HL[2] && rr[HL[51]].push((rr[HL[10]] | rr[HL[7]] << rr[HL[50]]) & HL[12]), YL(rr[HL[51]])
```

#### 575. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3455` → after: `L3402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3402) · [Before (L3455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3455)

```diff
-           return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = fe(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
+           return rr[HL[13]] = HL[2], typeof vL[rr[HL[1]]] === HL[14] ? vL[rr[HL[1]]] = pr(wL[rr[HL[1]]]) : vL[rr[HL[1]]]
```

#### 576. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3457-L3509` → after: `L3404-L3406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3404-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3404-L3406) · [Before (L3457-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3457-L3509)

```diff
-         if (ee[Ee(104) + Ee(105)] === AM[48]) {
-           function Ne(...ee) {
-             for (JM(ee[AM[11]] = AM[3], ee[-AM[72]] = 'CeqdujrM.m&s*DvL_}41:;O$U3ZHzg`wnRx9BVlhXI~yKY"aipF2TfbQ=c|o/>)PN^E[0S7kWGJt,56?!8+{<#](%@A', ee[AM[0]] = "" + (ee[AM[2]] || ""), ee[AM[71]] = ee[AM[0]].length, ee[-AM[73]] = [], ee[AM[54]] = AM[2], ee[AM[20]] = AM[2], ee[AM[ … [truncated]
-               if (ee[AM[28]] = ee[-AM[72]].indexOf(ee[AM[0]][ee[-AM[70]]]), ee[AM[28]] !== -AM[3])
-                 if (ee[AM[22]] < AM[2]) ee[AM[22]] = ee[AM[28]];
-                 else {
-                   JM(ee[AM[22]] += ee[AM[28]] * AM[29], ee[AM[54]] |= ee[AM[22]] << ee[AM[20]], ee[AM[20]] += (ee[AM[22]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
-                   do {
-                     JM(ee[-AM[73]].push(ee[AM[54]] & AM[10]), ee[AM[54]] >>= AM[4], ee[AM[20]] -= AM[4])
-                   } while (ee[AM[20]] > AM[22]);
-                   ee[AM[22]] = -AM[3]
-                 } return ee[AM[22]] > -AM[3] && ee[-AM[73]].push((ee[AM[54]] | ee[AM[22]] << ee[AM[20]]) & AM[10]), oM(ee[-AM[73]])
-           }
- 
-           function Qe(...ee) {
-             return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = Ne(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
- ... (37 more removed lines; see GitHub link above)
+         if (rr[sr(HL[3]) + sr(119)] === HL[44])(0, yr[HL[24]])("2 " + (0, qr[HL[35]])(rr));
+         else if (ZL(rr) < 10)(0, yr[HL[24]])("3 ");
+         else {
```

#### 577. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3511-L3513` → after: `L3408-L3410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3408-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3408-L3410) · [Before (L3511-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3511-L3513)

```diff
-             for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'hZM/$?yVLQDOP[R~z2_evtIx](c1qKBu,N:gkFGCl*U`HS>f!%"s6w8J^5n90|m;aT)dX#bY47{&}3+.E<pAW@jr=oi', ee[-AM[13]] = "" + (ee[AM[2]] || ""), ee[AM[27]] = ee[-AM[13]].length, ee[AM[17]] = [], ee[AM[40]] = AM[2], ee[AM[31]] = AM[2], ee[AM … [truncated]
-               if (ee[AM[83]] = ee[AM[3]].indexOf(ee[-AM[13]][ee[-AM[82]]]), ee[AM[83]] !== -AM[3])
-                 if (ee[AM[22]] < AM[2]) ee[AM[22]] = ee[AM[83]];
+             for (iL(rr[HL[13]] = HL[2], rr[HL[37]] = '"TesAI$27Y[f9Fa*tCk4S<!yE#uQxRO6(i_X5Zw+>|gop/8]?zqbc`jK}PH~rv1h%V@.D=LdlUnBG;{0):MW,^J3Nm&', rr[HL[24]] = "" + (rr[HL[1]] || ""), rr[-HL[53]] = rr[HL[24]].length, rr[-HL[43]] = [], rr[HL[10]] = HL[1], rr[HL[9]] = HL[1], rr[HL … [truncated]
+               if (rr[HL[54]] = rr[HL[37]].indexOf(rr[HL[24]][rr[HL[52]]]), rr[HL[54]] !== -HL[2])
+                 if (rr[HL[7]] < HL[1]) rr[HL[7]] = rr[HL[54]];
```

#### 578. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3515` → after: `L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3412) · [Before (L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3515)

```diff
-                   JM(ee[AM[22]] += ee[AM[83]] * AM[29], ee[AM[40]] |= ee[AM[22]] << ee[AM[31]], ee[AM[31]] += (ee[AM[22]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
+                   iL(rr[HL[7]] += rr[HL[54]] * HL[29], rr[HL[10]] |= rr[HL[7]] << rr[HL[9]], rr[HL[9]] += (rr[HL[7]] & HL[31]) > HL[32] ? HL[33] : HL[34]);
```

#### 579. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3517-L3520` → after: `L3414-L3417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3414-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3414-L3417) · [Before (L3517-L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3517-L3520)

```diff
-                     JM(ee[AM[17]].push(ee[AM[40]] & AM[10]), ee[AM[40]] >>= AM[4], ee[AM[31]] -= AM[4])
-                   } while (ee[AM[31]] > AM[22]);
-                   ee[AM[22]] = -AM[3]
-                 } return ee[AM[22]] > -AM[3] && ee[AM[17]].push((ee[AM[40]] | ee[AM[22]] << ee[AM[31]]) & AM[10]), oM(ee[AM[17]])
+                     iL(rr[-HL[43]].push(rr[HL[10]] & HL[12]), rr[HL[10]] >>= HL[11], rr[HL[9]] -= HL[11])
+                   } while (rr[HL[9]] > HL[7]);
+                   rr[HL[7]] = -HL[2]
+                 } return rr[HL[7]] > -HL[2] && rr[-HL[43]].push((rr[HL[10]] | rr[HL[7]] << rr[HL[9]]) & HL[12]), YL(rr[-HL[43]])
```

#### 580. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3524` → after: `L3421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3421) · [Before (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3524)

```diff
-             return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = de(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
+             return rr[HL[13]] = HL[2], typeof vL[rr[HL[1]]] === HL[14] ? vL[rr[HL[1]]] = Kr(wL[rr[HL[1]]]) : vL[rr[HL[1]]]
```

#### 581. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3526-L3669` → after: `L3423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3423) · [Before (L3526-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3526-L3669)

```diff
- 
-           function Oe(...ee) {
-             function Me(...ee) {
-               return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
-                 for (JM(ee[AM[11]] = AM[3], ee[-AM[38]] = '8EHDgBTU<YWdu7kmf[5Nv*t0hJ`aAzq4l,{+]:&wyC(F=ZSjxcGR|Os>^_3no9;6Q$p%?VeLM#K~b1iP"!/@rX})2I.', ee[AM[12]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[AM[12]].length, ee[AM[13]] = [], ee[-AM[47]] = AM[2], ee[AM[31]] = AM[2], e … [truncated]
-                   if (ee[-AM[84]] = ee[-AM[38]].indexOf(ee[AM[12]][ee[AM[26]]]), ee[-AM[84]] !== -AM[3])
-                     if (ee[AM[85]] < AM[2]) ee[AM[85]] = ee[-AM[84]];
-                     else {
-                       JM(ee[AM[85]] += ee[-AM[84]] * AM[29], ee[-AM[47]] |= ee[AM[85]] << ee[AM[31]], ee[AM[31]] += (ee[AM[85]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
-                       do {
-                         JM(ee[AM[13]].push(ee[-AM[47]] & AM[10]), ee[-AM[47]] >>= AM[4], ee[AM[31]] -= AM[4])
-                       } while (ee[AM[31]] > AM[22]);
-                       ee[AM[85]] = -AM[3]
-                     } return ee[AM[85]] > -AM[3] && ee[AM[13]].push((ee[-AM[47]] | ee[AM[85]] << ee[AM[31]]) & AM[10]), oM(ee[AM[13]])
-               }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
-             }
- ... (128 more removed lines; see GitHub link above)
+           Cr(120), eL()
```

#### 582. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3672-L3675` → after: `L3426-L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3426-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3426-L3431) · [Before (L3672-L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3672-L3675)

```diff
-         function Re(...ee) {
-           for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'u$;+%[aI1L{b7T`i?:<3H|5rnAylG^Z&@Y_4.o2f8"}JWcS!zx>PpvV~wjD*U/Oh,k]CB(gmRN=M#stF0e9X6qE)KdQ', ee[AM[0]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[AM[0]].length, ee[-AM[34]] = [], ee[AM[54]] = AM[2], ee[AM[20]] = AM[2], ee[AM[39]]  … [truncated]
-             if (ee[AM[28]] = ee[AM[3]].indexOf(ee[AM[0]][ee[AM[4]]]), ee[AM[28]] !== -AM[3])
-               if (ee[AM[39]] < AM[2]) ee[AM[39]] = ee[AM[28]];
+         function br(rr) {
+           var Lr, tr, pr, sr, Kr, Cr, br;
+           for (iL(Lr = "" + (rr || ""), tr = Lr.length, pr = [], sr = HL[1], Kr = HL[1], Cr = -HL[2]), br = HL[1]; br < tr; br++) {
+             var kr = 'f;u1APVs:0|U)Bv>LO.ej#C_S!58`+l(hykwi"}DEQ,N<qcXx4I&HZ[omFT3aW%?^pY*~t@zRdrn6G=K2MJ97${]bg/'.indexOf(Lr[br]);
+             if (kr !== -HL[2])
+               if (Cr < HL[1]) Cr = kr;
```

#### 583. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3677` → after: `L3433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3433) · [Before (L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3677)

```diff
-                 JM(ee[AM[39]] += ee[AM[28]] * AM[29], ee[AM[54]] |= ee[AM[39]] << ee[AM[20]], ee[AM[20]] += (ee[AM[39]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
+                 iL(Cr += kr * HL[29], sr |= Cr << Kr, Kr += (Cr & HL[31]) > HL[32] ? HL[33] : HL[34]);
```

#### 584. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3679-L3682` → after: `L3435-L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3435-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3435-L3440) · [Before (L3679-L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3679-L3682)

```diff
-                   JM(ee[-AM[34]].push(ee[AM[54]] & AM[10]), ee[AM[54]] >>= AM[4], ee[AM[20]] -= AM[4])
-                 } while (ee[AM[20]] > AM[22]);
-                 ee[AM[39]] = -AM[3]
-               } return ee[AM[39]] > -AM[3] && ee[-AM[34]].push((ee[AM[54]] | ee[AM[39]] << ee[AM[20]]) & AM[10]), oM(ee[-AM[34]])
+                   iL(pr.push(sr & HL[12]), sr >>= HL[11], Kr -= HL[11])
+                 } while (Kr > HL[7]);
+                 Cr = -HL[2]
+               }
+           }
+           return Cr > -HL[2] && pr.push((sr | Cr << Kr) & HL[12]), YL(pr)
```

#### 585. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3685-L3686` → after: `L3443-L3444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3443-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3443-L3444) · [Before (L3685-L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3685-L3686)

```diff
-         function ue(ee) {
-           return typeof uM[ee] === AM[14] ? uM[ee] = Re(ZM[ee]) : uM[ee]
+         function kr(...rr) {
+           return rr[HL[13]] = HL[2], typeof vL[rr[HL[1]]] === HL[14] ? vL[rr[HL[1]]] = br(wL[rr[HL[1]]]) : vL[rr[HL[1]]]
```

#### 586. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3689-L3696` → after: `L3447-L3458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3447-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3447-L3458) · [Before (L3689-L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3689-L3696)

```diff
-         function Ze() {
-           module.exports = async (ee = () => {
-             throw new Error(ue(AM[84]))
-           }) => {
-             const Me = new Set(process.argv.slice(AM[12]));
-             if (!Me.has(ue(AM[42]))) {
-               if (Me.size !== AM[3]) return AM[48];
-               if (!Me.has("-v")) return AM[48]
+         function Sr(...rr) {
+           rr[HL[13]] = HL[1];
+           const Lr = require("big-integer");
+           iL(rr[-HL[47]] = class {
+             static randomPrime(...rr) {
+               rr[HL[13]] = HL[2];
+               const tr = Lr.one.shiftLeft(rr[HL[1]] - HL[2]),
+                 pr = Lr.one.shiftLeft(rr[HL[1]]).prev();
+               for (; HL[46];) {
+                 let rr = Lr.randBetween(tr, pr);
+                 if (rr.isProbablePrime(256)) return rr
+               }
```

#### 587. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3698-L3711` → after: `L3460-L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3460-L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3460-L3469) · [Before (L3698-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3698-L3711)

```diff
-             return await (async () => {
-               function Me(...ee) {
-                 return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
-                   for (JM(ee[AM[11]] = AM[3], ee[-AM[63]] = '!zo63k:*^D.L`XrZ{d(/Uy97?bK"0MRiTGsFaJ~4$AfO=|V+QuN&B%H#Cq,85]e}wE2[)hSvgt1I@nYm;x>WjP_c<lp', ee[-AM[62]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[-AM[62]].length, ee[AM[17]] = [], ee[AM[54]] = AM[2], ee[AM[64]] = AM[2] … [truncated]
-                     if (ee[AM[28]] = ee[-AM[63]].indexOf(ee[-AM[62]][ee[AM[26]]]), ee[AM[28]] !== -AM[3])
-                       if (ee[AM[39]] < AM[2]) ee[AM[39]] = ee[AM[28]];
-                       else {
-                         JM(ee[AM[39]] += ee[AM[28]] * AM[29], ee[AM[54]] |= ee[AM[39]] << ee[AM[64]], ee[AM[64]] += (ee[AM[39]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
-                         do {
-                           JM(ee[AM[17]].push(ee[AM[54]] & AM[10]), ee[AM[54]] >>= AM[4], ee[AM[64]] -= AM[4])
-                         } while (ee[AM[64]] > AM[22]);
-                         ee[AM[39]] = -AM[3]
-                       } return ee[AM[39]] > -AM[3] && ee[AM[17]].push((ee[AM[54]] | ee[AM[39]] << ee[AM[64]]) & AM[10]), oM(ee[AM[17]])
-                 }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
+             static generate(rr) {
+               const tr = Lr(65537);
+               let pr, sr, Kr;
+               do {
+                 iL(pr = this.randomPrime(rr / HL[0]), sr = this.randomPrime(rr / HL[0]), Kr = Lr.lcm(pr.prev(), sr.prev()))
+               } while (Lr.gcd(tr, Kr).notEquals(HL[2]) || pr.minus(sr).abs().shiftRight(rr / HL[0] - 100).isZero());
+               return {
+                 e: tr,
+                 n: pr.multiply(sr),
+                 d: tr.modInv(Kr)
```

#### 588. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3713-L3715` → after: `L3471-L3493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3471-L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3471-L3493) · [Before (L3713-L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3713-L3715)

```diff
-               return void 0 === await ee() ? Me(103) + "l)" : ""
-             })(), AM[60]
-           }
+             }
+             static encrypt(rr, tr, pr) {
+               return Lr(rr).modPow(pr, tr)
+             }
+             static decrypt(...rr) {
+               return rr[HL[13]] = HL[4], Lr(rr[HL[1]]).modPow(rr[HL[2]], rr[HL[0]])
+             }
+             static encode(...rr) {
+               rr[HL[13]] = HL[2];
+               const tr = rr[HL[1]].split("").map((rr => rr.charCodeAt())).join("");
+               return Lr(tr)
+             }
+             static decode(...rr) {
+               rr[HL[13]] = HL[2];
+               const Lr = rr[HL[1]].toString();
+               rr[HL[37]] = "";
+ ... (7 more added lines; see GitHub link above)
```

#### 589. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3717` → after: `L3495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3495) · [Before (L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3717)

```diff
-         ue(98) in wM && Ze(), (0, ke[AM[27]])("5 ")
+         kr(117) + "A" in FL && Sr(), (0, yr[HL[24]])("5 ")
```

#### 590. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3719` → after: `L3497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3497) · [Before (L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3719)

```diff
-     }, Oe.i.subscribe("customBindingsChanged", (() => {
+     }, er.l.subscribe("customBindingsChanged", (() => {
```

#### 591. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3724` → after: `L3502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3502) · [Before (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3724)

```diff
-     const yM = () => GM || VM && Je.d.isInGame(),
+     const WL = () => TL || JL && ir.c.isInGame(),
```

#### 592. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3728` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3506) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3728)

```diff
-     Oe.i.subscribe("displaymodeFullscreenChange", (ee => {
+     er.l.subscribe("displaymodeFullscreenChange", (rr => {
```

#### 593. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3730` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3508) · [Before (L3730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3730)

```diff
-     })), Oe.i.subscribe("pointerLockUpdate", (ee => {
+     })), er.l.subscribe("pointerLockUpdate", (rr => {
```

#### 594. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3732` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3510) · [Before (L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3732)

```diff
-     })), Oe.i.subscribe("freeCursorUpdate", (ee => {
+     })), er.l.subscribe("freeCursorUpdate", (rr => {
```

#### 595. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3736` → after: `L3514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3514) · [Before (L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3736)

```diff
-         window.removeEventListener("wheel", LM), Xe.isIframed && !(0, Qe.q)() && (GM || VM) && window.addEventListener("wheel", LM, {
+         window.removeEventListener("wheel", PL), nr.isIframed && !(0, br.k)() && (TL || JL) && window.addEventListener("wheel", PL, {
```

#### 596. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3750` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3528) · [Before (L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3750)

```diff
-       Oe.i.cU("QTEMouseState", {
+       er.l.qN("QTEMouseState", {
```

#### 597. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3757-L3758` → after: `L3535-L3536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3535-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3535-L3536) · [Before (L3757-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3757-L3758)

```diff
-       const Ue = (0, ae.h)();
-       Ue.yPe = null !== (Me = function(ee, Me) {
+       const Rr = (0, Er.g)();
+       Rr.ztr = null !== (Lr = function(rr, Lr) {
```

#### 598. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3763` → after: `L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3541) · [Before (L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3763)

```diff
-         const Ee = null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.Xee) && void 0 !== Pe ? Pe : null;
+         const Kr = null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.Grr) && void 0 !== tr ? tr : null;
```

#### 599. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3765-L3766` → after: `L3543-L3544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3543-L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3543-L3544) · [Before (L3765-L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3765-L3766)

```diff
-         const Ne = null !== (Be = null === Me || void 0 === Me ? void 0 : Me.position) && void 0 !== Be ? Be : null;
-         if (fe.playerCanChangePos(ee.rW, Ne[0], Ne[1], Ne[2])) return null;
+         const Cr = null !== (pr = null === Lr || void 0 === Lr ? void 0 : Lr.position) && void 0 !== pr ? pr : null;
+         if (sr.playerCanChangePos(rr.EX, Cr[0], Cr[1], Cr[2])) return null;
```

#### 600. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3774-L3782` → after: `L3552-L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3552-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3552-L3560) · [Before (L3774-L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3774-L3782)

```diff
-         ee.eBe && (Fe = [...ee.eBe], ee.R6(Fe, Fe));
-         const ge = (Fe ? ee.camera.K8 : 0) + fe.getBlockReach(ee.rW);
-         return ee.pickBlock(Fe, ee.MBe, ge, ((Me, Pe, Be, Ee) => 0 !== Me && ("Board" !== fe.getMetaInfo(Me).rootName || fe.playerCanChangePos(ee.rW, Pe, Be, Ee) || Qe(Pe, Be, Ee))))
-       }(Ue, Ue.yPe)) && void 0 !== Me ? Me : Ue.yPe;
-       const ke = null !== (Pe = null === (fe = Ue.yPe) || void 0 === fe ? void 0 : fe.position) && void 0 !== Pe ? Pe : null,
-         ie = null !== (Ee = Ue.MBe) && void 0 !== Ee ? Ee : Ue.camera.Mee(),
-         me = ae.l.localPlayerPickActionHelper.getPickEntityResult(ie),
-         Re = null !== (Ne = Ue.yPe) && void 0 !== Ne && Ne.Xee ? (0, Ce.f)(Ue.yPe.Xee) : "Air",
-         ue = ee === de.c.UpFirePrimary || ee === de.c.UpFireSecondary,
+         rr.epr && (kr = [...rr.epr], rr.Brr(kr, kr));
+         const Sr = (kr ? rr.camera.Y1 : 0) + sr.getBlockReach(rr.EX);
+         return rr.pickBlock(kr, rr.Zpr, Sr, ((Lr, tr, pr, Kr) => 0 !== Lr && ("Board" !== sr.getMetaInfo(Lr).rootName || sr.playerCanChangePos(rr.EX, tr, pr, Kr) || br(tr, pr, Kr))))
+       }(Rr, Rr.ztr)) && void 0 !== Lr ? Lr : Rr.ztr;
+       const yr = null !== (tr = null === (sr = Rr.ztr) || void 0 === sr ? void 0 : sr.position) && void 0 !== tr ? tr : null,
+         qr = null !== (Kr = Rr.Zpr) && void 0 !== Kr ? Kr : Rr.camera.xrr(),
+         ar = Er.k.localPlayerPickActionHelper.getPickEntityResult(qr),
+         Zr = null !== (Cr = Rr.ztr) && void 0 !== Cr && Cr.Grr ? (0, or.f)(Rr.ztr.Grr) : "Air",
+         vr = rr === Br.d.UpFirePrimary || rr === Br.d.UpFireSecondary,
```

#### 601. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3784` → after: `L3562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3562) · [Before (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3784)

```diff
-         Se = ue ? ee === de.c.UpFireSecondary : ee === de.c.DownFireSecondary,
+         xr = vr ? rr === Br.d.UpFireSecondary : rr === Br.d.DownFireSecondary,
```

#### 602. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3786-L3787` → after: `L3564-L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3564-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3564-L3565) · [Before (L3786-L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3786-L3787)

```diff
-       Oe.i.cU("mouseState", {
-         OQ: ee,
+       er.l.qN("mouseState", {
+         Hb: rr,
```

#### 603. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3789-L3794` → after: `L3567-L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3567-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3567-L3572) · [Before (L3789-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3789-L3794)

```diff
-       }), (0, Be.sendColyMessage)(Ke.oh, {
-         OQ: ee,
-         RQ: re,
-         NN: ke,
-         QN: me
-       }, !0), (0, ae.d)().client.triggerGameCallback(Ze, Ue.rW, Se, null !== (Qe = null === ke || void 0 === ke ? void 0 : ke[0]) && void 0 !== Qe ? Qe : null, null !== (Fe = null === ke || void 0 === ke ? void 0 : ke[1]) && void 0 !== Fe ? Fe : null, null !== (ge = null === ke | … [truncated]
+       }), (0, pr.sendColyMessage)(Nr.Lh, {
+         Hb: rr,
+         Eb: jr,
+         eC: yr,
+         ZC: ar
+       }, !0), (0, Er.d)().client.triggerGameCallback(wr, Rr.EX, xr, null !== (br = null === yr || void 0 === yr ? void 0 : yr[0]) && void 0 !== br ? br : null, null !== (kr = null === yr || void 0 === yr ? void 0 : yr[1]) && void 0 !== kr ? kr : null, null !== (Sr = null === yr | … [truncated]
```

#### 604. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3799-L3801` → after: `L3577-L3579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3577-L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3577-L3579) · [Before (L3799-L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3799-L3801)

```diff
-       (0, ye.d)(ee, (() => {
-         const ee = (0, ae.h)();
-         return (0, Ve.M)(ee) || !1 !== ee.ZD.canCustomiseChar
+       (0, Wr.c)(rr, (() => {
+         const rr = (0, Er.g)();
+         return (0, Jr.R)(rr) || !1 !== rr.nH.canCustomiseChar
```

#### 605. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3805` → after: `L3583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3583) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3805)

```diff
-   41661: (ee, Me, Pe) => {
+   41428: (rr, Lr, tr) => {
```

#### 606. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3807-L3808` → after: `L3585-L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3585-L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3585-L3586) · [Before (L3807-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3807-L3808)

```diff
-       b: () => Ee,
-       c: () => Ne
+       c: () => Kr,
+       d: () => Cr
```

#### 607. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3810` → after: `L3588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3588) · [Before (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3810)

```diff
-     var Be = Pe(40978);
+     var pr = tr(40685);
```

#### 608. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3818` → after: `L3596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3596) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3818)

```diff
-       fe = ee, ee ? Be.c.setMultiplierType("emoteWheel", 0) : Be.c.removeMultiplier("emoteWheel")
+       sr = rr, rr ? pr.h.setMultiplierType("emoteWheel", 0) : pr.h.removeMultiplier("emoteWheel")
```

#### 609. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3821` → after: `L3599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3599) · [Before (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3821)

```diff
-   41674: (ee, Me, Pe) => {
+   41438: (rr, Lr, tr) => {
```

#### 610. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3823` → after: `L3601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3601) · [Before (L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3823)

```diff
-       return Boolean(ee.ZD.useInventory && ee.ZD.useFullInventory && ee.KJ.yBe(ee.rW))
+       return Boolean(rr.nH.useInventory && rr.nH.useFullInventory && rr.vY.Ksr(rr.EX))
```

#### 611. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3829` → after: `L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3607) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3829)

```diff
-   41578: (ee, Me, Pe) => {
+   41347: (rr, Lr, tr) => {
```

#### 612. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3832` → after: `L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3610) · [Before (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3832)

```diff
-       h: () => fe
+       f: () => sr
```

#### 613. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3834` → after: `L3612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3612) · [Before (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3834)

```diff
-     var Be = Pe(39608);
+     var pr = tr(39341);
```

#### 614. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3851-L3852` → after: `L3629-L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3629-L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3629-L3630) · [Before (L3851-L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3851-L3852)

```diff
-             qE: Me,
-             zE: Pe
+             tC: Lr,
+             pC: tr
```

#### 615. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3855` → after: `L3633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3633) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3855)

```diff
-         Qe = null === Ne ? Pe : null,
+         br = null === Cr ? tr : null,
```

#### 616. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3857-L3860` → after: `L3635-L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3635-L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3635-L3638) · [Before (L3857-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3857-L3860)

```diff
-           qE: Fe = null,
-           zE: ge = 0
-         } = null !== Ne && void 0 !== Ne ? Ne : {};
-       ee.animateEntity(Me, Be.g.Custom, Qe, fe, Ee, Fe, ge)
+           tC: kr = null,
+           pC: Sr = 0
+         } = null !== Cr && void 0 !== Cr ? Cr : {};
+       rr.animateEntity(Lr, pr.f.Custom, br, sr, Kr, kr, Sr)
```

#### 617. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3863` → after: `L3641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3641) · [Before (L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3863)

```diff
-   41668: (ee, Me, Pe) => {
+   41430: (rr, Lr, tr) => {
```

#### 618. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3865` → after: `L3643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3643) · [Before (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3865)

```diff
-       e: () => Ue
+       c: () => Rr
```

#### 619. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3867-L3869` → after: `L3645-L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3645-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3645-L3647) · [Before (L3867-L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3867-L3869)

```diff
-     var Be = Pe(40921),
-       fe = Pe(349),
-       Ee = Pe(2595);
+     var pr = tr(40635),
+       sr = tr(388),
+       Kr = tr(2600);
```

#### 620. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3873-L3876` → after: `L3651-L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3651-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3651-L3654) · [Before (L3873-L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3873-L3876)

```diff
-       const Ne = (0, Ee.h)(),
-         Qe = null !== (ee = null === (Me = Ne.KJ.lBe(Ne.rW)) || void 0 === Me ? void 0 : Me.selectedItem) && void 0 !== ee ? ee : null,
-         Fe = Qe ? (0, Ee.d)().getItemStat(Ne.rW, Qe.name, "attackCooldownMs") : null,
-         ge = (0, fe.dd)(Fe, null === Qe || void 0 === Qe || null === (Pe = Qe.attributes.customAttributes) || void 0 === Pe || null === (Be = Pe.enchantments) || void 0 === Be ? void 0 : Be["Attack Speed"]);
+       const Cr = (0, Kr.g)(),
+         br = null !== (rr = null === (Lr = Cr.vY.tsr(Cr.EX)) || void 0 === Lr ? void 0 : Lr.selectedItem) && void 0 !== rr ? rr : null,
+         kr = br ? (0, Kr.d)().getItemStat(Cr.EX, br.name, "attackCooldownMs") : null,
+         Sr = (0, sr.Ad)(kr, null === br || void 0 === br || null === (tr = br.attributes.customAttributes) || void 0 === tr || null === (pr = tr.enchantments) || void 0 === pr ? void 0 : pr["Attack Speed"]);
```

#### 621. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3897-L3898` → after: `L3675-L3676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3675-L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3675-L3676) · [Before (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3897-L3898)

```diff
-     var Fe = Pe(41661),
-       ge = Pe(1465);
+     var kr = tr(41428),
+       Sr = tr(1429);
```

#### 622. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3907` → after: `L3685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3685) · [Before (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3907)

```diff
-             if (Me.noteTry(ee, Pe), this.tries = Me, (0, ge.z)() && !(0, Fe.b)()) {
+             if (Lr.noteTry(rr, tr), this.tries = Lr, (0, Sr.y)() && !(0, kr.c)()) {
```

#### 623. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3909-L3911` → after: `L3687-L3689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3687-L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3687-L3689) · [Before (L3909-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3909-L3911)

```diff
-               (0, Be.g)();
-               const ee = (0, Ee.h)();
-               null === (fe = ee.KJ.Mfe(ee.rW)) || void 0 === fe || null === (Qe = fe.eJ) || void 0 === Qe || Qe.repeatAttack()
+               (0, pr.e)();
+               const rr = (0, Kr.g)();
+               null === (sr = rr.vY.gsr(rr.EX)) || void 0 === sr || null === (br = sr.kY) || void 0 === br || br.repeatAttack()
```

#### 624. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3936` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3714) · [Before (L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3936)

```diff
-   41581: (ee, Me, Pe) => {
+   41350: (rr, Lr, tr) => {
```

#### 625. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3941-L3943` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3721) · [Before (L3941-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3941-L3943)

```diff
-       m: () => ke,
-       p: () => me,
-       r: () => Ke
+       l: () => Nr
```

#### 626. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3945-L3951` → after: `L3723-L3729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3723-L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3723-L3729) · [Before (L3945-L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3945-L3951)

```diff
-     var Be = Pe(41586),
-       fe = Pe(39638),
-       Ee = Pe(2588),
-       Ne = Pe(2273),
-       Qe = Pe(26),
-       Fe = Pe(2595);
-     const ge = new Be.e;
+     var pr = tr(41356),
+       sr = tr(39376),
+       Kr = tr(2587),
+       Cr = tr(2246),
+       br = tr(33),
+       kr = tr(2600);
+     const Sr = new pr.b;
```

#### 627. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3964` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3742) · [Before (L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3964)

```diff
-         void 0 !== Me && Ne.c.delete(Me)
+         void 0 !== Lr && Cr.e.delete(Lr)
```

#### 628. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3966` → after: `L3744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3744) · [Before (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3966)

```diff
-       Ke(), Qe.i.cU("playerRosterChanged", ge.ids())
+       Nr(), br.l.qN("playerRosterChanged", Sr.ids())
```

#### 629. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3972-L3973` → after: `L3750-L3751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3750-L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3750-L3751) · [Before (L3972-L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3972-L3973)

```diff
-       const fe = (0, Fe.h)();
-       return null === (Pe = fe.xO[fe.rW]) || void 0 === Pe || null === (Be = Pe[ee]) || void 0 === Be ? void 0 : Be[Me]
+       const sr = (0, kr.g)();
+       return null === (tr = sr.Ue[sr.EX]) || void 0 === tr || null === (pr = tr[rr]) || void 0 === pr ? void 0 : pr[Lr]
```

#### 630. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3986` → after: `L3764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3764) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3986)

```diff
-         of Pe) void 0 === Ee || Oe(fe) || Ne.c.delete(Ee);
+         of tr) void 0 === Kr || er(sr) || Cr.e.delete(Kr);
```

#### 631. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3994-L3995` → after: `L3772-L3773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3772-L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3772-L3773) · [Before (L3994-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L3994-L3995)

```diff
-           for (const ee in Ne)(0, fe.k)(Ee, ee, Ne[ee]);
-       (Me.length > 0 || Pe.length > 0) && Qe.i.cU("playerRosterChanged", ge.ids())
+           for (const rr in Cr)(0, sr.f)(Kr, rr, Cr[rr]);
+       (Lr.length > 0 || tr.length > 0) && br.l.qN("playerRosterChanged", Sr.ids())
```

#### 632. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4001-L4002` → after: `L3779-L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3779-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3779-L3780) · [Before (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4001-L4002)

```diff
-         (0, fe.h)(ee);
-         for (const Pe in Me)(0, fe.d)(ee, Pe, Me[Pe])
+         (0, sr.d)(rr);
+         for (const tr in Lr)(0, sr.b)(rr, tr, Lr[tr])
```

#### 633. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4007` → after: `L3785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3785) · [Before (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4007)

```diff
-       return ee === (0, Fe.h)().OW || (0, Fe.d)().client.hasEntity(ee)
+       return rr === (0, kr.g)().BX || (0, kr.d)().client.hasEntity(rr)
```

#### 634. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4010` → after: `L3788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3788) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4010)

```diff
-   40604: (ee, Me, Pe) => {
+   40317: (rr, Lr, tr) => {
```

#### 635. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4012-L4016` → after: `L3790-L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3790-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3790-L3794) · [Before (L4012-L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4012-L4016)

```diff
-       b: () => ne,
-       f: () => Ie,
-       h: () => be,
-       j: () => ve,
-       k: () => Ae
+       d: () => ur,
+       g: () => gr,
+       k: () => lr,
+       m: () => fr,
+       o: () => Hr
```

#### 636. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4018-L4020` → after: `L3796-L3798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3796-L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3796-L3798) · [Before (L4018-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4018-L4020)

```diff
-     var Be = Pe(39545),
-       fe = Pe(40608),
-       Ee = Pe(359),
+     var pr = tr(39277),
+       sr = tr(40320),
+       Kr = tr(397),
```

#### 637. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4022-L4027` → after: `L3800-L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3800-L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3800-L3805) · [Before (L4022-L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4022-L4027)

```diff
-       Qe = Pe(4853);
-     const Fe = new Be.qd,
-       ge = new Be.qd,
-       Ue = new Be.qd,
-       Ke = new Be.qd,
-       ke = new Be.qd,
+       br = tr(4962);
+     const kr = new pr.ra,
+       Sr = new pr.ra,
+       Rr = new pr.ra,
+       Nr = new pr.ra,
+       yr = new pr.ra,
```

#### 638. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4033-L4034` → after: `L3811-L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3811-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3811-L3812) · [Before (L4033-L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4033-L4034)

```diff
-       me = new Be.qd(1, 0, 0),
-       Oe = new Be.qd(0, 1, 0),
+       ar = new pr.ra(1, 0, 0),
+       er = new pr.ra(0, 1, 0),
```

#### 639. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4038` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3816) · [Before (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4038)

```diff
-       Se = new Be.qd,
+       xr = new pr.ra,
```

#### 640. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4049` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3827) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4049)

```diff
-         return Math.abs(Pe) <= Qe.d && Math.abs(Be) <= (0, Qe.j)() ? {
+         return Math.abs(tr) <= br.d && Math.abs(pr) <= (0, br.m)() ? {
```

#### 641. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4054` → after: `L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3832) · [Before (L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4054)

```diff
-       Ue.FPe(Me[0], Me[1], Me[2]),
+       Rr.jtr(Lr[0], Lr[1], Lr[2]),
```

#### 642. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4056-L4058` → after: `L3834-L3836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3834-L3836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3834-L3836) · [Before (L4056-L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4056-L4058)

```diff
-           const Me = ee.SK.pfe(),
-             Pe = Me ? Be.Matrix.FromArrayToRef(Me.worldMatrix, 0, Ze) : ee.SK.oW().activeCamera.getWorldMatrix();
-           Be.qd.TransformNormalToRef(me, Pe, Ke), Ke.normalize(), Be.qd.TransformNormalToRef(Oe, Pe, ke), ke.normalize()
+           const Lr = rr.PN.BKr(),
+             tr = Lr ? pr.Matrix.FromArrayToRef(Lr.worldMatrix, 0, wr) : rr.PN.rM().activeCamera.getWorldMatrix();
+           pr.ra.TransformNormalToRef(ar, tr, Nr), Nr.normalize(), pr.ra.TransformNormalToRef(er, tr, yr), yr.normalize()
```

#### 643. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4060-L4061` → after: `L3838-L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3838-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3838-L3839) · [Before (L4060-L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4060-L4061)

```diff
-       const Ne = Be.qd.Dot(Ue, Ke);
-       let Fe = -Be.qd.Dot(Ue, ke);
+       const Cr = pr.ra.Dot(Rr, Nr);
+       let kr = -pr.ra.Dot(Rr, yr);
```

#### 644. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4063` → after: `L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3841) · [Before (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4063)

```diff
-       const ge = null !== (Pe = null === (fe = ee.SK.pfe()) || void 0 === fe ? void 0 : fe.projectionMatrix) && void 0 !== Pe ? Pe : ee.SK.oW().activeCamera.getProjectionMatrix().m;
+       const Sr = null !== (tr = null === (sr = rr.PN.BKr()) || void 0 === sr ? void 0 : sr.projectionMatrix) && void 0 !== tr ? tr : rr.PN.rM().activeCamera.getProjectionMatrix().m;
```

#### 645. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4068-L4069` → after: `L3846-L3847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3846-L3847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3846-L3847) · [Before (L4068-L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4068-L4069)

```diff
-       const Pe = ee.SK.oW(),
-         fe = Pe.xd(),
+       const tr = rr.PN.rM(),
+         sr = tr.zB(),
```

#### 646. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4073-L4075` → after: `L3851-L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3851-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3851-L3853) · [Before (L4073-L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4073-L4075)

```diff
-       const Qe = ee.SK.pfe(),
-         Ue = Qe ? Se.FPe(Qe.eye[0], Qe.eye[1], Qe.eye[2]) : ee.SK.camera.globalPosition;
-       Fe.FPe(Ue.x + 10 * Me[0], Ue.y + 10 * Me[1], Ue.z + 10 * Me[2]);
+       const br = rr.PN.BKr(),
+         Rr = br ? xr.jtr(br.eye[0], br.eye[1], br.eye[2]) : rr.PN.camera.globalPosition;
+       kr.jtr(Rr.x + 10 * Lr[0], Rr.y + 10 * Lr[1], Rr.z + 10 * Lr[2]);
```

#### 647. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4077` → after: `L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3855) · [Before (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4077)

```diff
-       return Be.qd.ProjectToRef(Fe, Re, Ke, re, ge), ge.z < 0 || ge.z > 1 ? null : (de.x = ge.x / Ee * 100, de.y = ge.y / Ne * 100, de)
+       return pr.ra.ProjectToRef(kr, Zr, Nr, jr, Sr), Sr.z < 0 || Sr.z > 1 ? null : (Br.x = Sr.x / Kr * 100, Br.y = Sr.y / Cr * 100, Br)
```

#### 648. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4094` → after: `L3872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3872) · [Before (L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4094)

```diff
-       return 1 / (null !== (Me = null === (Pe = ee.SK.pfe()) || void 0 === Pe ? void 0 : Pe.projectionMatrix[0]) && void 0 !== Me ? Me : ee.SK.oW().activeCamera.getProjectionMatrix().m[0])
+       return 1 / (null !== (Lr = null === (tr = rr.PN.BKr()) || void 0 === tr ? void 0 : tr.projectionMatrix[0]) && void 0 !== Lr ? Lr : rr.PN.rM().activeCamera.getProjectionMatrix().m[0])
```

#### 649. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4098-L4100` → after: `L3876-L3878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3876-L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3876-L3878) · [Before (L4098-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4098-L4100)

```diff
-       const Be = ee.SK.pfe(),
-         fe = Be ? Be.worldMatrix : ee.SK.oW().activeCamera.getWorldMatrix().m,
-         Ee = ee.Wk;
+       const pr = rr.PN.BKr(),
+         sr = pr ? pr.worldMatrix : rr.PN.rM().activeCamera.getWorldMatrix().m,
+         Kr = rr.Sq;
```

#### 650. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4106-L4108` → after: `L3884-L3886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3884-L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3884-L3886) · [Before (L4106-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4106-L4108)

```diff
-       const Pe = ee.Wk,
-         Be = ee.SK.pfe(),
-         fe = Be ? Se.FPe(Be.eye[0], Be.eye[1], Be.eye[2]) : ee.SK.camera.globalPosition;
+       const tr = rr.Sq,
+         pr = rr.PN.BKr(),
+         sr = pr ? xr.jtr(pr.eye[0], pr.eye[1], pr.eye[2]) : rr.PN.camera.globalPosition;
```

#### 651. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4113` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3891) · [Before (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4113)

```diff
-       return (0, Qe.f)(ee, Me, Qe.d, (0, Qe.j)())
+       return (0, br.g)(rr, Lr, br.d, (0, br.m)())
```

#### 652. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4116` → after: `L3894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3894) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4116)

```diff
-   41559: (ee, Me, Pe) => {
+   41327: (rr, Lr, tr) => {
```

#### 653. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4118` → after: `L3896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3896) · [Before (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4118)

```diff
-       c: () => ke
+       d: () => yr
```

#### 654. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4120-L4121` → after: `L3898-L3899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3898-L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3898-L3899) · [Before (L4120-L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4120-L4121)

```diff
-     var Be = Pe(219),
-       fe = Pe(359),
+     var pr = tr(192),
+       sr = tr(397),
```

#### 655. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4123-L4126` → after: `L3901-L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3901-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3901-L3904) · [Before (L4123-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4123-L4126)

```diff
-       Ne = Pe(38853),
-       Qe = Pe(38855),
-       Fe = Pe(2595);
-     const ge = Be.e.UR * Be.e.playerEyeToHeightRatio,
+       Cr = tr(38562),
+       br = tr(38565),
+       kr = tr(2600);
+     const Sr = pr.i.xZ * pr.i.playerEyeToHeightRatio,
```

#### 656. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4155-L4157` → after: `L3933-L3935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3933-L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3933-L3935) · [Before (L4155-L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4155-L4157)

```diff
-           const Be = (0, Qe.f)(Me.soundName);
-           if (!Be) return console.error(`AudioEntityManager: no sound found for "${Me.soundName}", dropping audio entity ${ee}`), void this.remove(ee);
-           const fe = Ne.b.play(Be, Me.volume, Pe, Me.maxHearDist, Me.refDistance, !0);
+           const pr = (0, br.e)(Lr.soundName);
+           if (!pr) return console.error(`AudioEntityManager: no sound found for "${Lr.soundName}", dropping audio entity ${rr}`), void this.remove(rr);
+           const sr = Cr.c.play(pr, Lr.volume, tr, Lr.maxHearDist, Lr.refDistance, !0);
```

#### 657. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4164` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3942) · [Before (L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4164)

```diff
-           const ee = (0, Fe.h)();
+           const rr = (0, kr.g)();
```

#### 658. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4166` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3944) · [Before (L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4166)

```diff
-           const Me = ee.KJ.pI(ee.rW);
+           const Lr = rr.vY.ZH(rr.EX);
```

#### 659. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4169-L4170` → after: `L3947-L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3947-L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3947-L3948) · [Before (L4169-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4169-L4170)

```diff
-               if (!ee.KJ.hPe(Pe, "position")) continue;
-               const fe = ee.KJ.pI(Pe),
+               if (!rr.vY.qpr(tr, "position")) continue;
+               const sr = rr.vY.ZH(tr),
```

#### 660. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4181` → after: `L3959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3959) · [Before (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4181)

```diff
-   38730: (ee, Me, Pe) => {
+   38432: (rr, Lr, tr) => {
```

#### 661. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4183` → after: `L3961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3961) · [Before (L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4183)

```diff
-       e: () => Fe
+       c: () => kr
```

#### 662. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4185-L4187` → after: `L3963-L3965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3963-L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3963-L3965) · [Before (L4185-L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4185-L4187)

```diff
-     var Be = Pe(10404),
-       fe = Pe(7661),
-       Ee = Pe(38733);
+     var pr = tr(10360),
+       sr = tr(7747),
+       Kr = tr(38439);
```

#### 663. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4204-L4206` → after: `L3982-L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3982-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3982-L3984) · [Before (L4204-L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4204-L4206)

```diff
-       const Pe = (0, Be.g)(ee),
-         Fe = "number" === typeof Pe ? Pe : 0;
-       return null !== (0, Ee.f)(Fe).name ? {
+       const tr = (0, pr.d)(rr),
+         kr = "number" === typeof tr ? tr : 0;
+       return null !== (0, Kr.c)(kr).name ? {
```

#### 664. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4215` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3993) · [Before (L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4215)

```diff
-   10404: (ee, Me, Pe) => {
+   10360: (rr, Lr, tr) => {
```

#### 665. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4217-L4221` → after: `L3995-L3999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3995-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L3995-L3999) · [Before (L4217-L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4217-L4221)

```diff
-       c: () => Ee,
-       g: () => Ne,
-       j: () => Qe,
-       m: () => ge,
-       p: () => Fe
+       b: () => Kr,
+       d: () => Cr,
+       h: () => br,
+       k: () => Sr,
+       n: () => kr
```

#### 666. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4223-L4224` → after: `L4001-L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4001-L4002) · [Before (L4223-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4223-L4224)

```diff
-     var Be = Pe(219),
-       fe = Pe(5607);
+     var pr = tr(192),
+       sr = tr(5780);
```

#### 667. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4227` → after: `L4005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4005) · [Before (L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4227)

```diff
-       return Ne(ee) === Be.c.gameOrPluginOnPlayerAuthRejected.code
+       return Cr(rr) === pr.e.gameOrPluginOnPlayerAuthRejected.code
```

#### 668. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4236` → after: `L4014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4014) · [Before (L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4236)

```diff
-       return null !== (Me = Object.keys(fe.d).find((Me => fe.d[Me] === ee))) && void 0 !== Me ? Me : null
+       return null !== (Lr = Object.keys(sr.d).find((Lr => sr.d[Lr] === rr))) && void 0 !== Lr ? Lr : null
```

#### 669. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4249` → after: `L4027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4027) · [Before (L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4249)

```diff
-   41603: (ee, Me, Pe) => {
+   41367: (rr, Lr, tr) => {
```

#### 670. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4253-L4259` → after: `L4031-L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4031-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4031-L4037) · [Before (L4253-L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4253-L4259)

```diff
-     var Be = Pe(1394),
-       fe = Pe(1564),
-       Ee = Pe(24),
-       Ne = Pe(1540),
-       Qe = Pe(1551),
-       Fe = Pe(1769),
-       ge = Pe(38992);
+     var pr = tr(1362),
+       sr = tr(1534),
+       Kr = tr(26),
+       Cr = tr(1504),
+       br = tr(1516),
+       kr = tr(1735),
+       Sr = tr(38690);
```

#### 671. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4263-L4264` → after: `L4041-L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4041-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4041-L4042) · [Before (L4263-L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4263-L4264)

```diff
-         BP: Me,
-         fP: Pe
+         Lt: Lr,
+         tt: tr
```

#### 672. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4266-L4268` → after: `L4044-L4046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4044-L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4044-L4046) · [Before (L4266-L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4266-L4268)

```diff
-       const Ue = null !== Me && void 0 !== Me ? Me : (0, Qe.c)().gameNameWithVariation;
-       (0, Be.B)(Ue) && ((0, ge.k)(), (0, Ne.X)((() => {
-         console.log("Received matchmaking order from game server to game", Me), (0, Ee.k)("inGameReplay"), (0, Fe.navigatePreserveSearch)((0, fe.e)(Ue, null !== Pe && void 0 !== Pe ? Pe : void 0))
+       const Rr = null !== Lr && void 0 !== Lr ? Lr : (0, br.b)().gameNameWithVariation;
+       (0, pr.I)(Rr) && ((0, Sr.i)(), (0, Cr.Y)((() => {
+         console.log("Received matchmaking order from game server to game", Lr), (0, Kr.o)("inGameReplay"), (0, kr.navigatePreserveSearch)((0, sr.d)(Rr, null !== tr && void 0 !== tr ? tr : void 0))
```

#### 673. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4272` → after: `L4050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4050) · [Before (L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4272)

```diff
-   41594: (ee, Me, Pe) => {
+   41363: (rr, Lr, tr) => {
```

#### 674. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4275-L4277` → after: `L4054-L4055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4054-L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4054-L4055) · [Before (L4275-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4275-L4277)

```diff
-       h: () => Fe,
-       l: () => ge,
-       o: () => Ke
+       e: () => Sr,
+       f: () => Nr
```

#### 675. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4279-L4282` → after: `L4057-L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4057-L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4057-L4060) · [Before (L4279-L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4279-L4282)

```diff
-     var Be = Pe(2269),
-       fe = Pe(26),
-       Ee = Pe(1605),
-       Ne = Pe(1426);
+     var pr = tr(2237),
+       sr = tr(33),
+       Kr = tr(1583),
+       Cr = tr(1399);
```

#### 676. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4286` → after: `L4064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4064) · [Before (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4286)

```diff
-       fe.i.cU("newUiRequest", {
+       sr.l.qN("newUiRequest", {
```

#### 677. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4293` → after: `L4071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4071) · [Before (L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4293)

```diff
-       fe.i.cU("removeUiRequest", ee, !0);
+       sr.l.qN("removeUiRequest", rr, !0);
```

#### 678. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4299` → after: `L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4077) · [Before (L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4299)

```diff
-       fe.i.cU("clearUiRequests");
+       sr.l.qN("clearUiRequests");
```

#### 679. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4311` → after: `L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4089) · [Before (L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4311)

```diff
-             title: (0, Ne.k)(Fe.params, Be.gameBridge.latest("hiddenPlayerNames"))
+             title: (0, Cr.i)(kr.params, pr.gameBridge.latest("hiddenPlayerNames"))
```

#### 680. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4323` → after: `L4101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4101) · [Before (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4323)

```diff
-   38733: (ee, Me, Pe) => {
+   38439: (rr, Lr, tr) => {
```

#### 681. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4325` → after: `L4103-L4104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4103-L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4103-L4104) · [Before (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4325)

```diff
-       d: () => Ee,
+       b: () => Kr,
+       c: () => kr,
```

#### 682. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4327-L4328` → after: `L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4106) · [Before (L4327-L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4327-L4328)

```diff
-       h: () => Ne,
-       i: () => fe
+       j: () => sr
```

#### 683. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4330` → after: `L4108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4108) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4330)

```diff
-     var Be = Pe(219);
+     var pr = tr(192);
```

#### 684. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4333` → after: `L4111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4111) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4333)

```diff
-       const Me = ee.endsWith(Be.l);
+       const Lr = rr.endsWith(pr.q);
```

#### 685. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4335` → after: `L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4113) · [Before (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4335)

```diff
-         text: (Me ? ee.slice(0, -Be.l.length) : ee) || null,
+         text: (Lr ? rr.slice(0, -pr.q.length) : rr) || null,
```

#### 686. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4343` → after: `L4121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4121) · [Before (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4343)

```diff
-       return null !== Pe.name && "" === Be.c[Pe.name].text && null !== Me ? Me : Pe.reason
+       return null !== tr.name && "" === pr.e[tr.name].text && null !== Lr ? Lr : tr.reason
```

#### 687. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4350` → after: `L4128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4128) · [Before (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4350)

```diff
-       const fe = null !== (Me = Object.keys(Be.c).find((Me => Be.c[Me].code === ee))) && void 0 !== Me ? Me : null;
+       const sr = null !== (Lr = Object.keys(pr.e).find((Lr => pr.e[Lr].code === rr))) && void 0 !== Lr ? Lr : null;
```

#### 688. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4354` → after: `L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4132) · [Before (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4354)

```diff
-         reason: null !== Pe && void 0 !== Pe ? Pe : `${Ee}\nCode: ${ee}`,
+         reason: null !== tr && void 0 !== tr ? tr : `${Kr}\nCode: ${rr}`,
```

#### 689. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4362` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4140) · [Before (L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4362)

```diff
-       } = Be.c[fe], ge = ee === Be.c.outdatedVersion.code || ee === Be.c.loadRecaptchaError.code;
+       } = pr.e[sr], Sr = rr === pr.e.outdatedVersion.code || rr === pr.e.loadRecaptchaError.code;
```

#### 690. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4366` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4144) · [Before (L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4366)

```diff
-         reason: "" !== Ne ? Ne : null !== Pe && void 0 !== Pe ? Pe : ee === Be.c.gameOrPluginKick.code ? Qe : `Code: ${ee}`,
+         reason: "" !== Cr ? Cr : null !== tr && void 0 !== tr ? tr : rr === pr.e.gameOrPluginKick.code ? br : `Code: ${rr}`,
```

#### 691. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4368` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4146) · [Before (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4368)

```diff
-         automaticallyReconnect: ee === Be.c.customGameUpdated.code || ee === Be.c.duplicateLobbyNameError.code,
+         automaticallyReconnect: rr === pr.e.customGameUpdated.code || rr === pr.e.duplicateLobbyNameError.code,
```

#### 692. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4373` → after: `L4151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4151) · [Before (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4373)

```diff
-   41586: (ee, Me, Pe) => {
+   41356: (rr, Lr, tr) => {
```

#### 693. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4375` → after: `L4153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4153) · [Before (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4375)

```diff
-       e: () => Be
+       b: () => pr
```

#### 694. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4387-L4388` → after: `L4165-L4166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4165-L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4165-L4166) · [Before (L4387-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4387-L4388)

```diff
-         for (const Be of ee.Ze) {
-           let ee = this.members.get(Be.Se);
+         for (const pr of rr.vr) {
+           let rr = this.members.get(pr.wr);
```

#### 695. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4392-L4393` → after: `L4170-L4171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4170-L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4170-L4171) · [Before (L4392-L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4392-L4393)

```diff
-             }, this.members.set(Be.Se, ee), Me.added.push(Be.Se)), null !== Be.Ie && (ee.name = Be.Ie), null !== Be.De || Be.ne.length > 0) {
-             const Pe = null === Be.De ? {} : JSON.parse(Be.De);
+             }, this.members.set(pr.wr, rr), Lr.added.push(pr.wr)), null !== pr.jr && (rr.name = pr.jr), null !== pr.gr || pr.cr.length > 0) {
+             const tr = null === pr.gr ? {} : JSON.parse(pr.gr);
```

#### 696. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4395` → after: `L4173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4173) · [Before (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4395)

```diff
-             for (const Me of Be.ne) delete ee.settings[Me], Pe[Me] = void 0;
+             for (const Lr of pr.cr) delete rr.settings[Lr], tr[Lr] = void 0;
```

#### 697. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4397` → after: `L4175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4175) · [Before (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4397)

```diff
-               playerId: Be.Se,
+               playerId: pr.wr,
```

#### 698. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4402` → after: `L4180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4180) · [Before (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4402)

```diff
-         for (const Be of ee.Ae) {
+         for (const pr of rr.lr) {
```

#### 699. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4407` → after: `L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4185) · [Before (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4407)

```diff
-             name: null !== (Pe = ee.name) && void 0 !== Pe ? Pe : void 0
+             name: null !== (tr = rr.name) && void 0 !== tr ? tr : void 0
```

#### 700. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4420` → after: `L4198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4198) · [Before (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4420)

```diff
-         return null !== (Me = null === (Pe = this.members.get(ee)) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== Me ? Me : void 0
+         return null !== (Lr = null === (tr = this.members.get(rr)) || void 0 === tr ? void 0 : tr.name) && void 0 !== Lr ? Lr : void 0
```

#### 701. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4435` → after: `L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4213) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4435)

```diff
-   41616: (ee, Me, Pe) => {
+   41386: (rr, Lr, tr) => {
```

#### 702. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4438` → after: `L4216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/188.js#L4216) · [Before (L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/188.js#L4438)

```diff
-       i: () => fe
+       g: () => sr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (97 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L4)

```diff
-   36260: (ee, Me, Pe) => {
+   36060: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L7-L9` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L7-L9) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L7-L9)

```diff
-       f: () => ye,
-       h: () => Ce,
-       i: () => Le
+       d: () => Wr,
+       e: () => or,
+       h: () => Pr
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L11-L21` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L11-L21) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L11-L21)

```diff
-     var Be = Pe(59),
-       fe = Pe(340),
-       Ee = Pe(3529),
-       Ne = Pe(1702),
-       Qe = Pe(1585),
-       Fe = Pe(1355),
-       ge = Pe(24),
-       Ue = Pe(2306),
-       Ke = Pe(5148),
-       ke = Pe(36263),
-       ie = Pe(36290);
+     var pr = tr(72),
+       sr = tr(375),
+       Kr = tr(3644),
+       Cr = tr(1678),
+       br = tr(1554),
+       kr = tr(1317),
+       Sr = tr(26),
+       Rr = tr(2282),
+       Nr = tr(5270),
+       yr = tr(36063),
+       qr = tr(36095);
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L26)

```diff
-       if (0 === ee.beds) return null !== Pe && void 0 !== Pe ? Pe : "";
+       if (0 === rr.beds) return null !== tr && void 0 !== tr ? tr : "";
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L38-L43` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L38-L43) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L38-L43)

```diff
-     var Oe = Pe(36294),
-       Re = Pe(1697),
-       ue = Pe(36302),
-       Ze = Pe(3645),
-       Se = Pe(5182),
-       re = Pe(26);
+     var er = tr(36097),
+       Zr = tr(1669),
+       vr = tr(36100),
+       wr = tr(3754),
+       xr = tr(5301),
+       jr = tr(33);
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L45-L46` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L45-L46) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L45-L46)

```diff
-       De = `.InGameUi .${ue.k}`,
-       be = [`${De} .UiRequests`, `${De} .${Se.b}`, ".InGameUi .ChatInputWrapper"],
+       cr = `.InGameUi .${vr.i}`,
+       lr = [`${cr} .UiRequests`, `${cr} .${xr.e}`, ".InGameUi .ChatInputWrapper"],
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L89)

```diff
-           Pe.style.setProperty(Ie, `${ge}px`);
+           tr.style.setProperty(gr, `${Sr}px`);
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L99)

```diff
-         const ge = (0, re.j)(Ze.h, Ne);
+         const Sr = (0, jr.o)(wr.g, Cr);
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L105-L106` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L105-L106) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L105-L106)

```diff
-     var ae = Pe(2452),
-       oe = (Pe(2325), Pe(1456));
+     var Er = tr(2441),
+       Yr = (tr(2304), tr(1423));
```

#### 10. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L130` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L129-L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L130)

```diff
-         Ee = null !== (0, Ue.h)("replay"),
+         sr = (0, Nr.g)(),
+         Kr = null !== (0, Rr.i)("replay"),
```

#### 11. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L133)

```diff
-         } = (0, ge.o)(["isUiHidden"]);
+         } = (0, Sr.q)(["isUiHidden"]);
```

#### 12. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L141-L142` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L141-L142) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L141-L142)

```diff
-       } = (0, ge.o)(["isTouchScreen", "openEverythingMenuName"]);
-       return !ee && null !== Me && Me !== fe.r.SHOP
+       } = (0, Sr.q)(["isTouchScreen", "openEverythingMenuName"]);
+       return !rr && null !== Lr && Lr !== sr.o.SHOP
```

#### 13. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L173)

```diff
-         } = (0, ge.o)(["crosshairGameView"]);
+         } = (0, Sr.q)(["crosshairGameView"]);
```

#### 14. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L186)

```diff
-       const ee = (0, Ee.k)("matchReplay");
+       const rr = (0, Kr.g)("matchReplay");
```

#### 15. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L199)

```diff
-       } = (0, Fe.A)(), Ue = (0, Re.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
+       } = (0, kr.z)(), Rr = (0, Zr.g)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
```

#### 16. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L201)

```diff
-       } = (0, ge.o)(["isTouchScreen"]);
+       } = (0, Sr.q)(["isTouchScreen"]);
```

#### 17. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L215)

```diff
-         }), (0, oe.jsxs)(Ne.k, {
+         }), (0, Yr.jsxs)(Cr.e, {
```

#### 18. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L218)

```diff
-             (0, ke.j)(Me.key).catch(ie.e)
+             (0, yr.j)(Lr.key).catch(qr.g)
```

#### 19. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L227)

```diff
-           }), (0, oe.jsx)(Qe.c, {
+           }), (0, Yr.jsx)(br.d, {
```

#### 20. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L230)

```diff
-         }), void 0 !== Pe && (0, oe.jsx)(Ne.n, {
+         }), void 0 !== tr && (0, Yr.jsx)(Cr.i, {
```

#### 21. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L238)

```diff
-   36294: (ee, Me, Pe) => {
+   36097: (rr, Lr, tr) => {
```

#### 22. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L240-L243` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L240-L243) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L240-L243)

```diff
-       d: () => de,
-       g: () => Fe,
-       j: () => Ue,
-       k: () => ie
+       e: () => Br,
+       h: () => kr,
+       i: () => Rr,
+       l: () => qr
```

#### 23. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L245-L247` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L245-L247) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L245-L247)

```diff
-     var Be = Pe(59),
-       fe = Pe(1467),
-       Ee = Pe(24);
+     var pr = tr(72),
+       sr = tr(1434),
+       Kr = tr(26);
```

#### 24. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L249` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L249) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L249)

```diff
-     const Qe = new fe.c;
+     const br = new sr.d;
```

#### 25. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L301)

```diff
-   36279: (ee, Me, Pe) => {
+   36082: (rr, Lr, tr) => {
```

#### 26. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L303)

```diff
-       c: () => Ee
+       d: () => Kr
```

#### 27. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L305-L306` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L305-L306) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L305-L306)

```diff
-     var Be = Pe(2269),
-       fe = Pe(1605);
+     var pr = tr(2237),
+       sr = tr(1583);
```

#### 28. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L316` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L316) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L316)

```diff
-   36290: (ee, Me, Pe) => {
+   36095: (rr, Lr, tr) => {
```

#### 29. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L320` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L319-L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L320)

```diff
-       i: () => Ne
+       g: () => br,
+       j: () => Cr
```

#### 30. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L322-L323` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L322-L323) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L322-L323)

```diff
-     var Be = Pe(1605),
-       fe = Pe(10410);
+     var pr = tr(1583),
+       sr = tr(10371);
```

#### 31. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L330)

```diff
-         subtitle: null !== (Ee = (0, fe.j)(Me)) && void 0 !== Ee ? Ee : Pe,
+         subtitle: null !== (Kr = (0, sr.k)(Lr)) && void 0 !== Kr ? Kr : tr,
```

#### 32. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L336) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L336)

```diff
-       Ne(Ee, ee, fe.b.cantOpen.text)
+       Cr(Kr, rr, sr.d.cantOpen.text)
```

#### 33. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L339)

```diff
-   36265: (ee, Me, Pe) => {
+   36072: (rr, Lr, tr) => {
```

#### 34. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L341-L343` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L341-L343) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L341-L343)

```diff
-       e: () => ke,
-       i: () => Ke,
-       m: () => ie
+       b: () => yr,
+       f: () => Nr,
+       g: () => qr
```

#### 35. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L345-L348` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L345-L348) · [Before (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L345-L348)

```diff
-     var Be = Pe(59),
-       fe = Pe(2269),
-       Ee = Pe(36271),
-       Ne = Pe(349);
+     var pr = tr(72),
+       sr = tr(2237),
+       Kr = tr(36074),
+       Cr = tr(388);
```

#### 36. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L380-L381` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L380-L381) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L380-L381)

```diff
-             const Pe = ee.streak > 0 ? ` \xb7 ${ee.streak} kill streak` : "",
-               Be = `${ee.finalKill?"Final kill: ":""}${this.name(ee.killer)} eliminated ${this.name(ee.victim,"you")}${Pe}`;
+             const tr = rr.streak > 0 ? ` \xb7 ${rr.streak} kill streak` : "",
+               pr = `${rr.finalKill?"Final kill: ":""}${this.name(rr.killer)} eliminated ${this.name(rr.victim,"you")}${tr}`;
```

#### 37. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L383)

```diff
-               IK: ee.IK,
+               ON: rr.ON,
```

#### 38. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L390)

```diff
-               IK: ee.IK,
+               ON: rr.ON,
```

#### 39. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L398)

```diff
-               IK: ee.IK, icon: "skull", tone: ee.victim === Me ? "bad" : "neutral", label: `${this.name(ee.victim)} died`
+               ON: rr.ON, icon: "skull", tone: rr.victim === Lr ? "bad" : "neutral", label: `${this.name(rr.victim)} died`
```

#### 40. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L402-L403` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L402-L403) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L402-L403)

```diff
-             const fe = null === ee.breaker ? null !== (Be = ee.breakerName) && void 0 !== Be ? Be : "Something" : this.name(ee.breaker),
-               Ee = ee.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Ne.L)(ee.team)} bed`,
+             const sr = null === rr.breaker ? null !== (pr = rr.breakerName) && void 0 !== pr ? pr : "Something" : this.name(rr.breaker),
+               Kr = rr.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Cr.V)(rr.team)} bed`,
```

#### 41. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L406) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L406)

```diff
-               IK: ee.IK,
+               ON: rr.ON,
```

#### 42. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L409) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L409)

```diff
-               label: `${fe} broke ${Ee}`
+               label: `${sr} broke ${Kr}`
```

#### 43. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L414-L415` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L414-L415) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L414-L415)

```diff
-               Pe = null === Me ? "" : ` \u2192 ${Me}`,
-               Be = "" === ee.withItem ? "" : ` (${ee.withItem})`;
+               tr = null === Lr ? "" : ` \u2192 ${Lr}`,
+               pr = "" === rr.withItem ? "" : ` (${rr.withItem})`;
```

#### 44. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L417)

```diff
-               IK: ee.IK,
+               ON: rr.ON,
```

#### 45. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L420)

```diff
-               label: `${this.name(ee.actor)}${Pe}${Be}`
+               label: `${this.name(rr.actor)}${tr}${pr}`
```

#### 46. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L425)

```diff
-               IK: ee.IK, icon: "shield", tone: ee.player === Me ? "good" : "neutral", label: `${this.name(ee.player)} got ${ee.material} armour`
+               ON: rr.ON, icon: "shield", tone: rr.player === Lr ? "good" : "neutral", label: `${this.name(rr.player)} got ${rr.material} armour`
```

#### 47. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L428` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L428) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L428)

```diff
-             const Me = ee.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Ne.L)(ee.team)} team`;
+             const Lr = rr.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Cr.V)(rr.team)} team`;
```

#### 48. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L430)

```diff
-               IK: ee.IK,
+               ON: rr.ON,
```

#### 49. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L433) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L433)

```diff
-               label: `${Me} upgraded armour to ${ee.tier}`
+               label: `${Lr} upgraded armour to ${rr.tier}`
```

#### 50. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L440)

```diff
-         return ee === this.me && this.found.ownRecording ? Me : this.found.names.get(ee) || Qe
+         return rr === this.me && this.found.ownRecording ? Lr : this.found.names.get(rr) || br
```

#### 51. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L443)

```diff
-     var ge = Pe(1467);
+     var Sr = tr(1434);
```

#### 52. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L446)

```diff
-         this.scan = ee, this.replayId = Me, this.playbackMark = Pe, this.listeners = new ge.c, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
+         this.scan = rr, this.replayId = Lr, this.playbackMark = tr, this.listeners = new Sr.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
```

#### 53. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L462)

```diff
-         null !== Qe && fe > (null !== (Pe = null === (Be = this.settled) || void 0 === Be ? void 0 : Be.open) && void 0 !== Pe ? Pe : this.shownOpen) && (this.settled = {
+         null !== br && sr > (null !== (tr = null === (pr = this.settled) || void 0 === pr ? void 0 : pr.open) && void 0 !== tr ? tr : this.shownOpen) && (this.settled = {
```

#### 54. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L529)

```diff
-           const Be = ee.moments.filter((ee => ee.IK >= Me && ee.IK <= Pe)).map((ee => ({
+           const pr = rr.moments.filter((rr => rr.ON >= Lr && rr.ON <= tr)).map((rr => ({
```

#### 55. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L531)

```diff
-             IK: ee.IK - Me
+             ON: rr.ON - Lr
```

#### 56. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L553)

```diff
-       if (ee.byteLength > (null !== (Be = (0, Ee.e)().maxBytes) && void 0 !== Be ? Be : 1 / 0)) return null;
+       if (rr.byteLength > (null !== (pr = (0, Kr.c)().maxBytes) && void 0 !== pr ? pr : 1 / 0)) return null;
```

#### 57. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L555) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L555)

```diff
-         Ne = await Pe.e(252).then((() => Pe(43987)));
+         Cr = await tr.e(253).then((() => tr(43794)));
```

#### 58. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L564)

```diff
-           Qe.terminate(), Pe(new Error(`Reading the replay's moments failed: ${ee.message}`))
+           br.terminate(), tr(new Error(`Reading the replay's moments failed: ${rr.message}`))
```

#### 59. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L569) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L569)

```diff
-       return null !== (ee = null === (Me = fe.gameBridge.latest("replay")) || void 0 === Me ? void 0 : Me.id) && void 0 !== ee ? ee : null
+       return null !== (rr = null === (Lr = sr.gameBridge.latest("replay")) || void 0 === Lr ? void 0 : Lr.id) && void 0 !== rr ? rr : null
```

#### 60. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L572)

```diff
-       return null !== (ee = null === (Me = fe.gameBridge.latest("replayEdits")) || void 0 === Me ? void 0 : Me.playbackMark) && void 0 !== ee ? ee : null
+       return null !== (rr = null === (Lr = sr.gameBridge.latest("replayEdits")) || void 0 === Lr ? void 0 : Lr.playbackMark) && void 0 !== rr ? rr : null
```

#### 61. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L576)

```diff
-       return Ue.open(ee, (() => (0, Ee.e)().open(ee, Me)))
+       return Rr.open(rr, (() => (0, Kr.c)().open(rr, Lr)))
```

#### 62. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L591)

```diff
-         Ne = null === Pe || null === Pe.me ? "all" : null !== Ee && void 0 !== Ee ? Ee : Pe.ownRecording ? "me" : "all",
+         Cr = null === tr || null === tr.me ? "all" : null !== Kr && void 0 !== Kr ? Kr : tr.ownRecording ? "me" : "all",
```

#### 63. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L613) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L613)

```diff
-   36263: (ee, Me, Pe) => {
+   36063: (rr, Lr, tr) => {
```

#### 64. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L616` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L616) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L616)

```diff
-       h: () => me,
+       i: () => ar,
```

#### 65. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L619-L627` → after: `L619-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L619-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L619-L627) · [Before (L619-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L619-L627)

```diff
-     var Be = Pe(2269),
-       fe = Pe(2293),
-       Ee = Pe(10408),
-       Ne = Pe(10410),
-       Qe = Pe(5148),
-       Fe = Pe(36265),
-       ge = Pe(36279),
-       Ue = Pe(36286),
-       Ke = Pe(1901);
+     var pr = tr(2237),
+       sr = tr(2266),
+       Kr = tr(10366),
+       Cr = tr(10371),
+       br = tr(5270),
+       kr = tr(36072),
+       Sr = tr(36082),
+       Rr = tr(36086),
+       Nr = tr(1864);
```

#### 66. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L635)

```diff
-       await Ze(await (0, Ee.c)(ee))
+       await wr(await (0, Kr.e)(rr))
```

#### 67. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L641-L642` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L641-L642) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L641-L642)

```diff
-           if (!await (0, ge.c)() || !Re(ee)) return;
-           const Pe = await (0, Ee.c)(ee).catch((Me => {
+           if (!await (0, Sr.d)() || !Zr(rr)) return;
+           const tr = await (0, Kr.e)(rr).catch((Lr => {
```

#### 68. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L644)

```diff
-             Me instanceof Error && Me.message === Ne.b.matchNotKept.text && (ie.add(ee), (null === (Pe = fe.e.values.matchReplay) || void 0 === Pe ? void 0 : Pe.key) === ee && fe.e.apply({
+             Lr instanceof Error && Lr.message === Cr.d.matchNotKept.text && (qr.add(rr), (null === (tr = sr.e.values.matchReplay) || void 0 === tr ? void 0 : tr.key) === rr && sr.e.apply({
```

#### 69. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L650)

```diff
-           (0, Ke.g)();
+           (0, Nr.h)();
```

#### 70. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L655) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L655)

```diff
-           Be.startsWith("/play/") && (0, Ue.h)(Be + Qe);
+           pr.startsWith("/play/") && (0, Rr.f)(pr + br);
```

#### 71. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L659) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L659)

```diff
-             throw ue() && (0, Ue.h)("/"), Me
+             throw vr() && (0, Rr.f)("/"), Lr
```

#### 72. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L669` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L669) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L669)

```diff
-       return (null === (Me = fe.e.values.matchReplay) || void 0 === Me ? void 0 : Me.key) === ee && ue() && !(0, Qe.e)()
+       return (null === (Lr = sr.e.values.matchReplay) || void 0 === Lr ? void 0 : Lr.key) === rr && vr() && !(0, br.d)()
```

#### 73. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L680)

```diff
-       (0, Qe.f)(!0), await (0, Fe.i)(ee.bytes, ee.source), Be.gameBridge.send("setReplayPlaying", !0)
+       (0, br.e)(!0), await (0, kr.f)(rr.bytes, rr.source), pr.gameBridge.send("setReplayPlaying", !0)
```

#### 74. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L683) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L683)

```diff
-   36108: (ee, Me, Pe) => {
+   35935: (rr, Lr, tr) => {
```

#### 75. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L685) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L685)

```diff
-       d: () => Ee
+       c: () => Kr
```

#### 76. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L687-L688` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L687-L688) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L687-L688)

```diff
-     var Be = Pe(5525),
-       fe = Pe(5533);
+     var pr = tr(5678),
+       sr = tr(5684);
```

#### 77. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L699` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L699) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L699)

```diff
-       return (0, fe.b)(!0, Pe, Ee, Fe), (0, Be.b)(Qe, Pe), Pe || Ne ? Me : null
+       return (0, sr.d)(!0, tr, Kr, kr), (0, pr.c)(br, tr), tr || Cr ? Lr : null
```

#### 78. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L702)

```diff
-   36302: (ee, Me, Pe) => {
+   36100: (rr, Lr, tr) => {
```

#### 79. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L707-L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L708) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L707-L708)

```diff
-       n: () => Ke,
-       p: () => me
+       o: () => ar
```

#### 80. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L710-L714` → after: `L710-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L710-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L710-L714) · [Before (L710-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L710-L714)

```diff
-     var Be = Pe(59),
-       fe = Pe(4539),
-       Ee = Pe(2452),
-       Ne = Pe(3645),
-       Qe = Pe(26);
+     var pr = tr(72),
+       sr = tr(4643),
+       Kr = tr(2441),
+       Cr = tr(3754),
+       br = tr(33);
```

#### 81. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L720)

```diff
-       const [Me] = (0, fe.c)(), [Pe, Ne] = (0, Be.useState)(!1);
+       const [Lr] = (0, sr.d)(), [tr, Cr] = (0, pr.useState)(!1);
```

#### 82. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L723-L724` → after: `L723-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L723-L724) · [Before (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L723-L724)

```diff
-         const Me = document.querySelector(`.${ge}`),
-           Pe = document.querySelector(`.${Ue}`),
+         const Lr = document.querySelector(`.${Sr}`),
+           tr = document.querySelector(`.${Rr}`),
```

#### 83. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L742)

```diff
-     const ke = `.InGameUi .${ge}`,
+     const yr = `.InGameUi .${Sr}`,
```

#### 84. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L773-L774` → after: `L773-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L773-L774) · [Before (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L773-L774)

```diff
-             Oe = Math.max(null !== (Ee = null === me || void 0 === me ? void 0 : me.getBoundingClientRect().bottom) && void 0 !== Ee ? Ee : 0, ...de.map((ee => ee.getBoundingClientRect().bottom))),
-             Re = null !== (Ne = null === Me || void 0 === Me || null === (Qe = Me.offsetParent) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
+             er = Math.max(null !== (Kr = null === ar || void 0 === ar ? void 0 : ar.getBoundingClientRect().bottom) && void 0 !== Kr ? Kr : 0, ...Br.map((rr => rr.getBoundingClientRect().bottom))),
+             Zr = null !== (Cr = null === Lr || void 0 === Lr || null === (br = Lr.offsetParent) || void 0 === br ? void 0 : br.getBoundingClientRect().top) && void 0 !== Cr ? Cr : 0;
```

#### 85. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L779)

```diff
-         const Ke = (0, Qe.j)(Ne.h, Ee);
+         const Nr = (0, br.o)(Cr.g, Kr);
```

#### 86. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L788)

```diff
-   10408: (ee, Me, Pe) => {
+   10366: (rr, Lr, tr) => {
```

#### 87. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L790-L791` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L790) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L790-L791)

```diff
-       c: () => me,
-       d: () => de,
+       e: () => ar,
```

#### 88. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L793` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L792-L793) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L793)

```diff
-       h: () => ke
+       k: () => qr,
+       l: () => yr
```

#### 89. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L800-L805` → after: `L800-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L800-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L800-L805) · [Before (L800-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L800-L805)

```diff
-       Ne = new RegExp(`^${fe.replace(/\//g,"\\/")}\\d{8}\\/[${Ee}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var Qe = Pe(177),
-       Fe = Pe(1754),
-       ge = Pe(121),
-       Ue = Pe(1276),
-       Ke = Pe(10410);
+       Cr = new RegExp(`^${sr.replace(/\//g,"\\/")}\\d{8}\\/[${Kr}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var br = tr(160),
+       kr = tr(1716),
+       Sr = tr(120),
+       Rr = tr(1244),
+       Nr = tr(10371);
```

#### 90. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L811) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L811)

```diff
-       }(ee) ? ee : null)
+       }(rr) ? rr : null)
```

#### 91. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L825) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L825)

```diff
-       (0, Ke.g)(Ke.b.matchDownloading);
+       (0, Nr.h)(Nr.d.matchDownloading);
```

#### 92. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L828) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L828)

```diff
-           bytes: await Fe.e.getMatchReplay(await Ue.userContextManager.getCurrentUserContext(), ee),
+           bytes: await kr.c.getMatchReplay(await Rr.userContextManager.getCurrentUserContext(), rr),
```

#### 93. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L834` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L834) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L834)

```diff
-         const ee = Pe instanceof Qe.e && 435 === Pe.httpCode && ("object" === typeof(Me = Pe.responseBody) && null !== Me && Me.reason === Be.reason) ? Ke.b.matchNotKept : Ke.b.matchDownloadFailed;
+         const rr = tr instanceof br.d && 435 === tr.httpCode && ("object" === typeof(Lr = tr.responseBody) && null !== Lr && Lr.reason === pr.reason) ? Nr.d.matchNotKept : Nr.d.matchDownloadFailed;
```

#### 94. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L839) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L839)

```diff
-         (0, Ke.c)(Ke.b.matchDownloading)
+         (0, Nr.g)(Nr.d.matchDownloading)
```

#### 95. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L844) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L844)

```diff
-   36286: (ee, Me, Pe) => {
+   36086: (rr, Lr, tr) => {
```

#### 96. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L847-L848` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L847-L848) · [Before (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L847-L848)

```diff
-       e: () => Ee,
-       h: () => fe
+       c: () => Kr,
+       f: () => sr
```

#### 97. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L868` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/189.js#L868) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/189.js#L868)

```diff
-           }] = await Promise.all([Promise.resolve().then((() => Pe(2034))), Promise.resolve().then((() => Pe(1605)))]);
+           }] = await Promise.all([Promise.resolve().then((() => tr(1995))), Promise.resolve().then((() => tr(1583)))]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L4)

```diff
-   39416: (ee, Me, Pe) => {
+   39120: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L6-L10) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L6-L10)

```diff
-       b: () => Ee,
-       f: () => Ne,
-       h: () => Fe,
-       l: () => ge,
-       n: () => Qe
+       d: () => Kr,
+       g: () => Cr,
+       k: () => kr,
+       o: () => Sr,
+       p: () => br
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L12-L13` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L12-L13) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L12-L13)

```diff
-     var Be = Pe(105),
-       fe = Pe(2047);
+     var pr = tr(107),
+       sr = tr(2017);
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L18)

```diff
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Ee}`
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Kr}`
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L27)

```diff
-       return (0, fe.d)(new Blob([ee], {
+       return (0, sr.b)(new Blob([rr], {
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L32)

```diff
-   36271: (ee, Me, Pe) => {
+   36074: (rr, Lr, tr) => {
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L34-L35)

```diff
-       e: () => Ne,
-       f: () => Ee
+       c: () => Cr,
+       g: () => Kr
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L37)

```diff
-     var Be = Pe(10410);
+     var pr = tr(10371);
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L40)

```diff
-         throw new Error(Be.b.viewerLoadFailed.text)
+         throw new Error(pr.d.viewerLoadFailed.text)
```

#### 10. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L56)

```diff
-   10410: (ee, Me, Pe) => {
+   10371: (rr, Lr, tr) => {
```

#### 11. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L58-L59` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L58) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L58-L59)

```diff
-       b: () => Ne,
-       c: () => ge,
+       d: () => Cr,
```

#### 12. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L61` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L60-L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L61)

```diff
-       j: () => Fe
+       h: () => Rr,
+       k: () => kr
```

#### 13. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L63)

```diff
-     var Be = Pe(26);
+     var pr = tr(33);
```

#### 14. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L182)

```diff
-       Be.i.cU("hideBottomMessage", ee.text)
+       pr.l.qN("hideBottomMessage", rr.text)
```

#### 15. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L187-L188` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L187-L188) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L187-L188)

```diff
-       const Pe = null !== (Me = ee.timeoutMs) && void 0 !== Me ? Me : "Error" === ee.type ? fe : Ee;
-       Be.i.cU("showBottomMessage", {
+       const tr = null !== (Lr = rr.timeoutMs) && void 0 !== Lr ? Lr : "Error" === rr.type ? sr : Kr;
+       pr.l.qN("showBottomMessage", {
```

#### 16. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L195)

```diff
-   39017: (ee, Me, Pe) => {
+   38707: (rr, Lr, tr) => {
```

#### 17. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L210)

```diff
-   39265: (ee, Me, Pe) => {
+   38957: (rr, Lr, tr) => {
```

#### 18. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L213)

```diff
-       e: () => Be
+       c: () => pr
```

#### 19. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L223)

```diff
-   39276: (ee, Me, Pe) => {
+   38971: (rr, Lr, tr) => {
```

#### 20. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L228-L236` → after: `L227-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L227-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L227-L236) · [Before (L228-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L228-L236)

```diff
-       H: () => De,
-       K: () => ve,
-       c: () => ge,
-       g: () => me,
-       j: () => Se,
-       m: () => Ze,
-       q: () => Ie,
-       u: () => re,
-       x: () => Oe
+       G: () => cr,
+       I: () => fr,
+       e: () => Sr,
+       h: () => ar,
+       k: () => xr,
+       o: () => wr,
+       s: () => gr,
+       v: () => jr,
+       w: () => er,
+       y: () => Br
```

#### 21. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L238-L240` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L238-L240) · [Before (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L238-L240)

```diff
-     var Be = Pe(1650),
-       fe = Pe(39281),
-       Ee = Pe(26);
+     var pr = tr(1627),
+       sr = tr(38976),
+       Kr = tr(33);
```

#### 22. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L255)

```diff
-       (0, fe.c)(Me, Ue) || (Ue = Me, Ee.i.cU(Ne, Ue))
+       (0, sr.e)(Lr, Rr) || (Rr = Lr, Kr.l.qN(Cr, Rr))
```

#### 23. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L263)

```diff
-       0 === ee.size && 0 === Ke.size || (Ke = new Map(ee), Ee.i.cU(Qe, Ke))
+       0 === rr.size && 0 === Nr.size || (Nr = new Map(rr), Kr.l.qN(br, Nr))
```

#### 24. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L271)

```diff
-       ee.length === ke.size && ee.every(((ee, Me) => ke.get(ee) === Me)) || (ke = new Map(ee.map(((ee, Me) => [ee, Me]))), Ee.i.cU(Fe, ke))
+       rr.length === yr.size && rr.every(((rr, Lr) => yr.get(rr) === Lr)) || (yr = new Map(rr.map(((rr, Lr) => [rr, Lr]))), Kr.l.qN(kr, yr))
```

#### 25. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L281)

```diff
-         return Be ? null !== (fe = Be.stepsAway) && void 0 !== fe ? fe : 1 : Me.has(ee.name) ? -1 : 0
+         return pr ? null !== (sr = pr.stepsAway) && void 0 !== sr ? sr : 1 : Lr.has(rr.name) ? -1 : 0
```

#### 26. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L305)

```diff
-       Ee.i.cU(ge, Pe)
+       Kr.l.qN(Sr, tr)
```

#### 27. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L313` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L313) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L313)

```diff
-       return (0, Be.b)(Ne, ie)
+       return (0, pr.c)(Cr, qr)
```

#### 28. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L317)

```diff
-       return (0, Be.b)(Qe, me)
+       return (0, pr.c)(br, ar)
```

#### 29. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L321)

```diff
-       return (0, Be.b)(Fe, Re)
+       return (0, pr.c)(kr, Zr)
```

#### 30. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L324)

```diff
-   39273: (ee, Me, Pe) => {
+   38962: (rr, Lr, tr) => {
```

#### 31. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L326-L327` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L326-L327) · [Before (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L326-L327)

```diff
-       b: () => Ee,
-       c: () => fe
+       d: () => Kr,
+       f: () => sr
```

#### 32. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L339)

```diff
-   39104: (ee, Me, Pe) => {
+   38802: (rr, Lr, tr) => {
```

#### 33. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L341-L343` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L341-L342) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L341-L343)

```diff
-       d: () => Ne,
-       f: () => me,
-       h: () => fe,
+       c: () => Cr,
+       g: () => ar,
```

#### 34. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L348)

```diff
-     var Be = Pe(39110);
+     var pr = tr(38810);
```

#### 35. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L372) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L372)

```diff
-       return Me.style[ee] = "0", Me.style.height = 100 * Be.d + "%", Me.style.background = "#000000", Me.style.pointerEvents = "auto", ke(Me), Me
+       return Lr.style[rr] = "0", Lr.style.height = 100 * pr.e + "%", Lr.style.background = "#000000", Lr.style.pointerEvents = "auto", yr(Lr), Lr
```

#### 36. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L404)

```diff
-         } = this.getElements(), fe = null !== (Pe = Fe) && void 0 !== Pe ? Pe : this.getContainer();
+         } = this.getElements(), sr = null !== (tr = kr) && void 0 !== tr ? tr : this.getContainer();
```

#### 37. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L406) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L406)

```diff
-         const Ee = this.markHost(Me > 0 ? Fe : null, Me >= 1);
+         const Kr = this.markHost(Lr > 0 ? kr : null, Lr >= 1);
```

#### 38. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L456) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L456)

```diff
-   39198: (ee, Me, Pe) => {
+   38897: (rr, Lr, tr) => {
```

#### 39. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L458-L462` → after: `L458-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L458-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L458-L462) · [Before (L458-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L458-L462)

```diff
-       A: () => ge,
-       D: () => Qe,
-       G: () => Ue,
-       d: () => Be,
-       f: () => ie,
+       B: () => er,
+       E: () => Sr,
+       I: () => br,
+       M: () => Rr,
+       e: () => pr,
```

#### 40. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L465)

```diff
-       o: () => me,
+       p: () => Cr,
```

#### 41. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L467)

```diff
-       u: () => Fe,
+       v: () => Nr,
```

#### 42. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L490` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L490) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L490)

```diff
-       return Me < fe ? Me : 0
+       return Lr < sr ? Lr : 0
```

#### 43. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L498) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L498)

```diff
-       return ee < .5 ? 4 * ee * ee * ee : 1 - (-2 * ee + 2) ** 3 / 2
+       return rr < .5 ? 4 * rr * rr * rr : 1 - (-2 * rr + 2) ** 3 / 2
```

#### 44. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L523)

```diff
-   39448: (ee, Me, Pe) => {
+   39168: (rr, Lr, tr) => {
```

#### 45. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L525-L527` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L525-L526) · [Before (L525-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L525-L527)

```diff
-       e: () => Ne,
-       h: () => fe,
-       j: () => Ee,
+       d: () => Cr,
+       g: () => sr,
```

#### 46. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L530-L531` → after: `L529-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L529-L531) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L530-L531)

```diff
-       o: () => Ke,
-       p: () => Fe
+       r: () => Rr,
+       s: () => Nr,
+       t: () => kr
```

#### 47. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L580)

```diff
-           Pe > fe ? ee = Ue : Me = Ue, Ue = (ee + Me) / 2
+           tr > sr ? rr = Rr : Lr = Rr, Rr = (rr + Lr) / 2
```

#### 48. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L601)

```diff
-   39110: (ee, Me, Pe) => {
+   38810: (rr, Lr, tr) => {
```

#### 49. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L605` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L604-L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L605)

```diff
-       h: () => Ee
+       f: () => sr,
+       g: () => Kr
```

#### 50. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L614)

```diff
-   36035: (ee, Me, Pe) => {
+   35871: (rr, Lr, tr) => {
```

#### 51. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L616` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L616) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L616)

```diff
-       e: () => Ee
+       b: () => Kr
```

#### 52. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L618)

```diff
-     var Be = Pe(1478);
+     var pr = tr(1446);
```

#### 53. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L622)

```diff
-       return null !== (ee = null === (Me = screen.orientation) || void 0 === Me ? void 0 : Me.type) && void 0 !== ee ? ee : innerWidth > innerHeight ? "landscape" : "portrait"
+       return null !== (rr = null === (Lr = screen.orientation) || void 0 === Lr ? void 0 : Lr.type) && void 0 !== rr ? rr : innerWidth > innerHeight ? "landscape" : "portrait"
```

#### 54. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L635)

```diff
-           this.holding && (0, Be.ym)(new Error("Game view size held for 60 s"))
+           this.holding && (0, pr.Xa)(new Error("Game view size held for 60 s"))
```

#### 55. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L662) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L662)

```diff
-   39029: (ee, Me, Pe) => {
+   38722: (rr, Lr, tr) => {
```

#### 56. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L664` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L664) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L664)

```diff
-     (0, Pe(1355).d)(Be)
+     (0, tr(1317).e)(pr)
```

#### 57. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L666` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L666) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L666)

```diff
-   39303: (ee, Me, Pe) => {
+   38997: (rr, Lr, tr) => {
```

#### 58. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L670-L671` → after: `L669-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L669-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L669-L671) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L670-L671)

```diff
-       g: () => Ke,
-       i: () => ke
+       f: () => qr,
+       j: () => Nr,
+       l: () => yr
```

#### 59. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L718` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L718) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L718)

```diff
-     var ge = Pe(26);
+     var Sr = tr(33);
```

#### 60. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L738` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L738) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L738)

```diff
-             if (ee !== Ee) Promise.all([Pe.e(126), Pe.e(127), Pe.e(123), Pe.e(124), Pe.e(263)]).then((() => Pe(55165))).then((Pe => {
+             if (rr !== Kr) Promise.all([tr.e(126), tr.e(127), tr.e(123), tr.e(124), tr.e(264)]).then((() => tr(54792))).then((tr => {
```

#### 61. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L744)

```diff
-               console.error(`Game message ${ee} failed`, Me)
+               console.error(`Game message ${rr} failed`, Lr)
```

#### 62. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L749` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L749) · [Before (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L749)

```diff
-               Promise.all([Pe.e(147), Pe.e(636)]).then((() => Pe(55162))).then((ee => {
+               Promise.all([tr.e(147), tr.e(237)]).then((() => tr(54790))).then((rr => {
```

#### 63. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L755) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L755)

```diff
-                 console.error(`Game message ${ee} failed`, Me)
+                 console.error(`Game message ${rr} failed`, Lr)
```

#### 64. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L771` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L771) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L771)

```diff
-           return Me.length > 0 ? Me : null
+           return Lr.length > 0 ? Lr : null
```

#### 65. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L774)

```diff
-         Pe.e(635).then((() => Pe(55157))).then((ee => {
+         tr.e(636).then((() => tr(54786))).then((rr => {
```

#### 66. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L780) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L780)

```diff
-           console.error(`Game message ${ee} failed`, Me)
+           console.error(`Game message ${rr} failed`, Lr)
```

#### 67. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L782-L783` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L782-L783) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L782-L783)

```diff
-       } else ge.i.cU("showPetUi", Me);
-       else ge.i.cU("refetchCode")
+       } else Sr.l.qN("showPetUi", Lr);
+       else Sr.l.qN("refetchCode")
```

#### 68. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L786) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L786)

```diff
-   39281: (ee, Me, Pe) => {
+   38976: (rr, Lr, tr) => {
```

#### 69. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L791)

```diff
-       c: () => Be
+       e: () => pr
```

#### 70. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L794)

```diff
-   36120: (ee, Me, Pe) => {
+   35944: (rr, Lr, tr) => {
```

#### 71. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L798` → after: `L798-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L798-L799) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L798)

```diff
-       j: () => Ke,
+       k: () => Nr,
+       m: () => Cr,
```

#### 72. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L800-L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L801) · [Before (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L800-L801)

```diff
-       r: () => ge,
-       v: () => Fe
+       q: () => kr
```

#### 73. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L803) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L803)

```diff
-     var Be = Pe(349);
+     var pr = tr(388);
```

#### 74. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L882)

```diff
-       return null !== (Me = Ee[ee]) && void 0 !== Me ? Me : {
+       return null !== (Lr = Kr[rr]) && void 0 !== Lr ? Lr : {
```

#### 75. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L989` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/190.js#L989) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/190.js#L989)

```diff
-       } = Qe[ee][Me], Ee = Be.b.sampleUniformIntDistribution(Pe, fe, "includeMax");
+       } = br[rr][Lr], Kr = pr.d.sampleUniformIntDistribution(tr, sr, "includeMax");
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/191.js#L4)

```diff
-   10425: (ee, Me, Pe) => {
+   10378: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/191.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/191.js#L9)

```diff
-     var Be = Pe(207);
+     var pr = tr(183);
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/191.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/191.js#L19)

```diff
-         return Be.T.flatMap((ee => {
+         return pr.L.flatMap((rr => {
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/191.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/191.js#L21)

```diff
-           const Pe = null !== (Me = this.marks.get(ee)) && void 0 !== Me ? Me : Ee.marks.get(ee);
+           const tr = null !== (Lr = this.marks.get(rr)) && void 0 !== Lr ? Lr : Kr.marks.get(rr);
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/191.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/191.js#L34)

```diff
-   10419: (ee, Me, Pe) => {
+   10376: (rr, Lr, tr) => {
```
