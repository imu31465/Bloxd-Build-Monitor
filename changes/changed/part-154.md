# Changed — Bundle Modifications Report (Part 154 / 167)

- **Updated at**: `2026-12-10T19:50 JST`
- **Part**: `154 / 167` (**418** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 153](part-153.md) · [Part 155 →](part-155.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (8wx45.6e265ffb → hvkwon.28d2233f · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (943 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4397` → after: `L4397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4397) · [Before (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4397)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? rt.Fc.None : rt.y.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? BN.Ac.None : BN.v.interactLabel(this.api.apiView, 0)
```

#### 428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4400` → after: `L4400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4400) · [Before (L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4400)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? 0 : rt.y.interactIcon(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? 0 : BN.v.interactIcon(this.api.apiView, 0)
```

#### 429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4410` → after: `L4410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4410) · [Before (L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4410)

```diff
-         "connection" === tt.type ? tt.phase === Tt.D.Activated && tt.conn !== this.activeConn && tt.conn > this.closedThrough ? (this.endSession(), this.activeConn = tt.conn, this.endGameGrants(), this.dropGameCamera()) : tt.phase !== Tt.D.Left && tt.phase !== Tt.D.Closed || tt.c … [truncated]
+         "connection" === NN.type ? NN.phase === dN.B.Activated && NN.conn !== this.activeConn && NN.conn > this.closedThrough ? (this.endSession(), this.activeConn = NN.conn, this.endGameGrants(), this.dropGameCamera()) : NN.phase !== dN.B.Left && NN.phase !== dN.B.Closed || NN.c … [truncated]
```

#### 430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4431` → after: `L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4431) · [Before (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4431)

```diff
-             if ("message" !== tt.type || tt.Jk !== rL.wc.GameCodeMessage || tt.payloadKind !== Tt.nc.Msgpack) return null;
+             if ("message" !== NN.type || NN.tr !== jt.uc.GameCodeMessage || NN.payloadKind !== dN.kc.Msgpack) return null;
```

#### 431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4444` → after: `L4444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4444) · [Before (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4444)

```diff
-           if ((0, st.h)(tt)) return void this.guard((() => {
+           if ((0, oN.i)(NN)) return void this.guard((() => {
```

#### 432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4479` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4479) · [Before (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4479)

```diff
-         this.highlightOwed = null === pt ? !(0, rt.Ve)(tt, 0, RR, RR, 0) : !(0, rt.Ve)(tt, 0, pt.pos, pt.normal, 1)
+         this.highlightOwed = null === nN ? !(0, BN.We)(NN, 0, uO, uO, 0) : !(0, BN.We)(NN, 0, nN.pos, nN.normal, 1)
```

#### 433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4492` → after: `L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4492) · [Before (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4492)

```diff
-           Rt = tt.gameNameWithVariation, At = null !== (Gt = (0, jt._b)(Rt)) && void 0 !== Gt ? Gt : void 0, bt = (0, lt.w)(tt.lobbyName), Ut = (0, lt.H)(tt.lobbyName)
+           ON = NN.gameNameWithVariation, VN = null !== (HN = (0, GN.mc)(ON)) && void 0 !== HN ? HN : void 0, uN = (0, sN.s)(NN.lobbyName), KN = (0, sN.E)(NN.lobbyName)
```

#### 434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4503` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4503) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4503)

```diff
-           kt = null !== (Tt = null === (Ot = this.options.gameFactory((0, jt.gc)(Rt))) || void 0 === Ot ? void 0 : Ot(Ut, bt, At, et)) && void 0 !== Tt ? Tt : {}
+           fN = null !== (dN = null === (LN = this.options.gameFactory((0, GN.sc)(ON))) || void 0 === LN ? void 0 : LN(KN, uN, VN, FN)) && void 0 !== dN ? dN : {}
```

#### 435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4505` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4505) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4505)

```diff
-           this.Km(qt)
+           this.Yr(RN)
```

#### 436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4509` → after: `L4509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4509) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4509)

```diff
-           mt = (0, Xt.b)(null === (rt = (ft = this.options).defaultPlugins) || void 0 === rt ? void 0 : rt.call(ft, Ut, bt, At, et), kt.plugins)
+           rN = (0, cN.c)(null === (BN = (jN = this.options).defaultPlugins) || void 0 === BN ? void 0 : BN.call(jN, KN, uN, VN, FN), fN.plugins)
```

#### 437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4511` → after: `L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4511) · [Before (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4511)

```diff
-           this.Km(qt)
+           this.Yr(RN)
```

#### 438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4514` → after: `L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4514) · [Before (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4514)

```diff
-         this.owners = Kt, this.tickers = Kt.filter((tt => void 0 !== tt.Pm)), this.renderers = Kt.filter((tt => void 0 !== tt.onAfterRender)), this.receivers = Kt.filter((tt => void 0 !== tt.onReceivedMessageFromServer)), this.writeAltVeto(Kt), this.writeHooks(Kt), this.writePubl … [truncated]
+         this.owners = TN, this.tickers = TN.filter((NN => void 0 !== NN.kr)), this.renderers = TN.filter((NN => void 0 !== NN.onAfterRender)), this.receivers = TN.filter((NN => void 0 !== NN.onReceivedMessageFromServer)), this.writeAltVeto(TN), this.writeHooks(TN), this.writePubl … [truncated]
```

#### 439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4540` → after: `L4540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4540) · [Before (L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4540)

```diff
-           this.round(this.tickers, GR), (0, DL.c)(performance.now() - tt)
+           this.round(this.tickers, fO), (0, Zt.b)(performance.now() - NN)
```

#### 440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4550-L4552` → after: `L4550-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4550-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4550-L4552) · [Before (L4550-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4550-L4552)

```diff
-           Lt = rt.y.frameMs(ht, 0);
-         yL.n.frame(Lt, rt.y.heading(ht, 0), rt.y.pitch(ht, 0), yL.k[tt]);
-         const Rt = (0, DL.l)(tt, Lt);
+           tN = BN.v.frameMs(eN, 0);
+         Qt.k.frame(tN, BN.v.heading(eN, 0), BN.v.pitch(eN, 0), Qt.h[NN]);
+         const ON = (0, Zt.i)(NN, tN);
```

#### 441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4567` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4567) · [Before (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4567)

```diff
-           this.Km(bt)
+           this.Yr(uN)
```

#### 442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4569` → after: `L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4569) · [Before (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4569)

```diff
-         this.showZoom(), this.items.flush(this.Km), this.writePromptWatch(), this.writeCustomButtons();
+         this.showZoom(), this.items.flush(this.Yr), this.writePromptWatch(), this.writeCustomButtons();
```

#### 443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4571` → after: `L4571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4571) · [Before (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4571)

```diff
-         this.ticks = 0, (0, DL.i)(At, tt, Rt, this.Km)
+         this.ticks = 0, (0, Zt.f)(VN, NN, ON, this.Yr)
```

#### 444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4578` → after: `L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4578) · [Before (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4578)

```diff
-           pt = rt.y.eventOverflowGen(tt, 0),
+           nN = BN.v.eventOverflowGen(NN, 0),
```

#### 445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4582` → after: `L4582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4582) · [Before (L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4582)

```diff
-         const Lt = rt.y.eventOverflowMask(tt, 0),
+         const tN = BN.v.eventOverflowMask(NN, 0),
```

#### 446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4584` → after: `L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4584) · [Before (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4584)

```diff
-         0 === Lt || null === Rt || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, rt.Ie)(Rt, 0, Lt);
+         0 === tN || null === ON || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, BN.Me)(ON, 0, tN);
```

#### 447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4591` → after: `L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4591) · [Before (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4591)

```diff
-         if (tt === rt.sc.Director) try {
+         if (NN === BN.nc.Director) try {
```

#### 448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4594` → after: `L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4594) · [Before (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4594)

```diff
-           return this.Km(et), rt.Bb.None
+           return this.Yr(FN), BN.qb.None
```

#### 449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4596` → after: `L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4596) · [Before (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4596)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return tt === rt.sc.AltVeto ? rt.o.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return NN === BN.nc.AltVeto ? BN.i.Allow : 0;
```

#### 450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4600` → after: `L4600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4600) · [Before (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4600)

```diff
-           throw (0, Ot.g)(et) && (this.fault = et), et
+           throw (0, LN.f)(FN) && (this.fault = FN), FN
```

#### 451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4613-L4614` → after: `L4613-L4614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4613-L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4613-L4614) · [Before (L4613-L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4613-L4614)

```diff
-           case rt.sc.AltVeto:
-           case rt.sc.AltAction: {
+           case BN.nc.AltVeto:
+           case BN.nc.AltAction: {
```

#### 452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4619` → after: `L4619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4619) · [Before (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4619)

```diff
-             if (tt === rt.sc.AltAction) return this.first((tt => {
+             if (NN === BN.nc.AltAction) return this.first((NN => {
```

#### 453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4627` → after: `L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4627) · [Before (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4627)

```diff
-             return "preventAction" === Kt ? rt.o.Prevent : "preventPlacement" === Kt ? rt.o.PreventPlacement : rt.o.Allow
+             return "preventAction" === TN ? BN.i.Prevent : "preventPlacement" === TN ? BN.i.PreventPlacement : BN.i.Allow
```

#### 454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4629` → after: `L4629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4629) · [Before (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4629)

```diff
-           case rt.sc.Click: {
+           case BN.nc.Click: {
```

#### 455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4631-L4632` → after: `L4631-L4632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4631-L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4631-L4632) · [Before (L4631-L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4631-L4632)

```diff
-               kt = 0 !== (tt & rt.gb.Alt),
-               mt = 0 !== (tt & rt.gb.HasPos),
+               fN = 0 !== (NN & BN._.Alt),
+               rN = 0 !== (NN & BN._.HasPos),
```

#### 456. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4636` → after: `L4636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4636) · [Before (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4636)

```diff
-               qt = 0 !== (tt & rt.gb.Up),
+               RN = 0 !== (NN & BN._.Up),
```

#### 457. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4638` → after: `L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4638) · [Before (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4638)

```diff
-             if (0 === (tt & rt.gb.AttackOnly) && this.first((tt => {
+             if (0 === (NN & BN._.AttackOnly) && this.first((NN => {
```

#### 458. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4651` → after: `L4651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4651) · [Before (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4651)

```diff
-           case rt.sc.ChangeBlock: {
+           case BN.nc.ChangeBlock: {
```

#### 459. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4659` → after: `L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4659) · [Before (L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4659)

```diff
-           case rt.sc.DropItem: {
+           case BN.nc.DropItem: {
```

#### 460. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4667` → after: `L4667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4667) · [Before (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4667)

```diff
-             return this.onError(new Error(`Unknown game call kind ${tt}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${NN}`)), 0
```

#### 461. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4671` → after: `L4671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4671) · [Before (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4671)

```diff
-         const Ut = Rt === rt.fd ? null : pR.decode(this.api.eventBytes(At, Math.min(Rt, bt)));
+         const KN = ON === BN.Xc ? null : tO.decode(this.api.eventBytes(VN, Math.min(ON, uN)));
```

#### 462. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4673-L4675` → after: `L4673-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4673-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4673-L4675) · [Before (L4673-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4673-L4675)

```diff
-           AA: [tt, pt, ht],
-           bA: Lt,
-           UA: Ut
+           dV: [NN, nN, eN],
+           LV: tN,
+           BV: KN
```

#### 463. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4683` → after: `L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4683) · [Before (L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4683)

```diff
-         })), this.bm("blockChangeRefused", null), this.bm("EditBoard", {
+         })), this.dr("blockChangeRefused", null), this.dr("EditBoard", {
```

#### 464. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4685` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4685) · [Before (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4685)

```diff
-         }), this.bm("EditCodeBlock", {
+         }), this.dr("EditCodeBlock", {
```

#### 465. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4691` → after: `L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4691) · [Before (L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4691)

```diff
-         tt === rt.Mc.ChestOpened ? this.items.chestOpened(ht, Lt, Rt) : tt !== rt.Mc.Synced && tt !== rt.Mc.ChestClosed && tt !== rt.Mc.ChestRefreshed || this.items.touch(), this.guard((() => {
+         NN === BN.Dc.ChestOpened ? this.items.chestOpened(eN, tN, ON) : NN !== BN.Dc.Synced && NN !== BN.Dc.ChestClosed && NN !== BN.Dc.ChestRefreshed || this.items.touch(), this.guard((() => {
```

#### 466. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4694-L4695` → after: `L4694-L4695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4694-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4694-L4695) · [Before (L4694-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4694-L4695)

```diff
-               case rt.Mc.Synced:
-                 bt.m.bm("syncedInvenFromServer");
+               case BN.Dc.Synced:
+                 uN.k.dr("syncedInvenFromServer");
```

#### 467. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4697-L4699` → after: `L4697-L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4697-L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4697-L4699) · [Before (L4697-L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4697-L4699)

```diff
-               case rt.Mc.ChestOpened:
-               case rt.Mc.ChestClosed:
-                 bt.m.bm("chestToggleFromServer", tt === rt.Mc.ChestOpened, !0);
+               case BN.Dc.ChestOpened:
+               case BN.Dc.ChestClosed:
+                 uN.k.dr("chestToggleFromServer", NN === BN.Dc.ChestOpened, !0);
```

#### 468. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4701-L4702` → after: `L4701-L4702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4701-L4702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4701-L4702) · [Before (L4701-L4702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4701-L4702)

```diff
-               case rt.Mc.ChestRefreshed:
-                 bt.m.bm("chestRefreshedFromServer");
+               case BN.Dc.ChestRefreshed:
+                 uN.k.dr("chestRefreshedFromServer");
```

#### 469. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4704-L4706` → after: `L4704-L4706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4704-L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4704-L4706) · [Before (L4704-L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4704-L4706)

```diff
-               case rt.Mc.EnchantingTable:
-                 bt.m.bm("enchantingTable", {
-                   Vk: Lt,
+               case BN.Dc.EnchantingTable:
+                 uN.k.dr("enchantingTable", {
+                   zf: tN,
```

#### 470. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4710-L4711` → after: `L4710-L4711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4710-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4710-L4711) · [Before (L4710-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4710-L4711)

```diff
-               case rt.Mc.HotbarRequest:
-                 bt.m.bm("setSelectedInventorySlotI", pt, !0);
+               case BN.Dc.HotbarRequest:
+                 uN.k.dr("setSelectedInventorySlotI", nN, !0);
```

#### 471. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4713-L4714` → after: `L4713-L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4713-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4713-L4714) · [Before (L4713-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4713-L4714)

```diff
-               case rt.Mc.Scrolled:
-                 bt.m.bm("ScrollInventorySlot", pt);
+               case BN.Dc.Scrolled:
+                 uN.k.dr("ScrollInventorySlot", nN);
```

#### 472. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4716-L4717` → after: `L4716-L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4716-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4716-L4717) · [Before (L4716-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4716-L4717)

```diff
-               case rt.Mc.NumberKey:
-                 bt.m.bm("numkeyPressed", pt + 1);
+               case BN.Dc.NumberKey:
+                 uN.k.dr("numkeyPressed", nN + 1);
```

#### 473. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4719-L4720` → after: `L4719-L4720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4719-L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4719-L4720) · [Before (L4719-L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4719-L4720)

```diff
-               case rt.Mc.DropRequested:
-                 bt.m.bm("DropInvenItem", 0 !== pt);
+               case BN.Dc.DropRequested:
+                 uN.k.dr("DropInvenItem", 0 !== nN);
```

#### 474. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4723` → after: `L4723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4723) · [Before (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4723)

```diff
-                 throw new Ot.c(`InventoryEvent of no kind: what ${tt}`)
+                 throw new LN.b(`InventoryEvent of no kind: what ${NN}`)
```

#### 475. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4732` → after: `L4732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4732) · [Before (L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4732)

```diff
-         this.bm("shotPlayer", {
+         this.dr("shotPlayer", {
```

#### 476. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4736` → after: `L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4736) · [Before (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4736)

```diff
-           LO: ht
+           fL: eN
```

#### 477. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4740-L4742` → after: `L4740-L4742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4740-L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4740-L4742) · [Before (L4740-L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4740-L4742)

```diff
-         this.bm("closeShopOnDamaged", null), this.guard((() => {
-           bt.m.bm("damagedByOtherPlayer", {
-             TA: null,
+         this.dr("closeShopOnDamaged", null), this.guard((() => {
+           uN.k.dr("damagedByOtherPlayer", {
+             XV: null,
```

#### 478. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4744` → after: `L4744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4744) · [Before (L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4744)

```diff
-             ih: tt
+             he: NN
```

#### 479. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4750-L4751` → after: `L4750-L4751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4750-L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4750-L4751) · [Before (L4750-L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4750-L4751)

```diff
-           bt.m.bm("yourAttackHit", {
-             Bt: Lt,
+           uN.k.dr("yourAttackHit", {
+             hN: tN,
```

#### 480. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4758` → after: `L4758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4758) · [Before (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4758)

```diff
-         this.localPhysicsType = tt, this.bm("PlayerPhysicsTypeUpdate", tt)
+         this.localPhysicsType = NN, this.dr("PlayerPhysicsTypeUpdate", NN)
```

#### 481. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4762` → after: `L4762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4762) · [Before (L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4762)

```diff
-           tt === Tt.Bd.UPDATE ? (0, Wt.h)(pt, {
+           NN === dN.Nd.UPDATE ? (0, CN.h)(nN, {
```

#### 482. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4767` → after: `L4767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4767) · [Before (L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4767)

```diff
-           }) : dt.c.remove(pt)
+           }) : yN.d.remove(nN)
```

#### 483. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4774` → after: `L4774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4774) · [Before (L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4774)

```diff
-         this.bm("showBottomMessage", {
+         this.dr("showBottomMessage", {
```

#### 484. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4781` → after: `L4781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4781) · [Before (L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4781)

```diff
-         this.bm("showBottomMessage", tR.e)
+         this.dr("showBottomMessage", eO.b)
```

#### 485. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4785` → after: `L4785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4785) · [Before (L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4785)

```diff
-         !this.zoomUnshown || tt && this.zoomHeld || (this.zoomUnshown = !1, this.bm("cameraZoomSet", this.zoom)), this.zoomHeld = tt
+         !this.zoomUnshown || NN && this.zoomHeld || (this.zoomUnshown = !1, this.dr("cameraZoomSet", this.zoom)), this.zoomHeld = NN
```

#### 486. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4790-L4794` → after: `L4790-L4794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4790-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4790-L4794) · [Before (L4790-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4790-L4794)

```diff
-             TA: pt,
-             OA: ht
-           } = (0, vL.e)(ZL.t, tt);
-           bt.m.bm("damagedByOtherPlayer", {
-             TA: pt,
+             XV: nN,
+             YV: eN
+           } = (0, kt.b)(Ut.w, NN);
+           uN.k.dr("damagedByOtherPlayer", {
+             XV: nN,
```

#### 487. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4815` → after: `L4815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4815) · [Before (L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4815)

```diff
-                   mode: rt.oe.All,
+                   mode: BN.ve.All,
```

#### 488. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4819-L4820` → after: `L4819-L4820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4819-L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4819-L4820) · [Before (L4819-L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4819-L4820)

```diff
-               } return Lt ? ht.size > rt.Xc ? {
-               mode: rt.oe.All,
+               } return tN ? eN.size > BN.Oc ? {
+               mode: BN.ve.All,
```

#### 489. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4823` → after: `L4823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4823) · [Before (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4823)

```diff
-               mode: rt.oe.Filter,
+               mode: BN.ve.Filter,
```

#### 490. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4826` → after: `L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4826) · [Before (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4826)

```diff
-               mode: rt.oe.Off,
+               mode: BN.ve.Off,
```

#### 491. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4832` → after: `L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4832) · [Before (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4832)

```diff
-             mode: rt.oe.All,
+             mode: BN.ve.All,
```

#### 492. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4836` → after: `L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4836) · [Before (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4836)

```diff
-         if (ht.mode === rt.oe.Off && !this.vetoSet) return;
+         if (eN.mode === BN.ve.Off && !this.vetoSet) return;
```

#### 493. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4838` → after: `L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4838) · [Before (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4838)

```diff
-         (0, rt.Sf)(pt, 0, ht.mode, ht.roots.length, Lt) ? this.vetoSet = ht.mode !== rt.oe.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, BN.Pf)(nN, 0, eN.mode, eN.roots.length, tN) ? this.vetoSet = eN.mode !== BN.ve.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 494. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4851` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4851) · [Before (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4851)

```diff
-           for (const ht of tt) ht.onPlayerAltAction && (pt |= 1 << rt.sc.AltAction), (ht.onPlayerClick || ht.onPlayerClickUp || ht.onPlayerAttackEntity) && (pt |= 1 << rt.sc.Click), ht.onPlayerChangeBlock && (pt |= 1 << rt.sc.ChangeBlock), ht.onPlayerDropItem && (pt |= 1 << rt.sc … [truncated]
+           for (const eN of NN) eN.onPlayerAltAction && (nN |= 1 << BN.nc.AltAction), (eN.onPlayerClick || eN.onPlayerClickUp || eN.onPlayerAttackEntity) && (nN |= 1 << BN.nc.Click), eN.onPlayerChangeBlock && (nN |= 1 << BN.nc.ChangeBlock), eN.onPlayerDropItem && (nN |= 1 << BN.nc … [truncated]
```

#### 495. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4854` → after: `L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4854) · [Before (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4854)

```diff
-         (0 !== ht || this.hooksSet) && ((0, rt._f)(pt, 0, ht) ? this.hooksSet = 0 !== ht : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== eN || this.hooksSet) && ((0, BN.Xf)(nN, 0, eN) ? this.hooksSet = 0 !== eN : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 496. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4863` → after: `L4863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4863) · [Before (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4863)

```diff
-         pt !== this.promptWatchSent && tt && !this.stopped() && (0, rt.vg)(tt, 0, AR[pt]) && (this.promptWatchSent = pt)
+         nN !== this.promptWatchSent && NN && !this.stopped() && (0, BN.wg)(NN, 0, KO[nN]) && (this.promptWatchSent = nN)
```

#### 497. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4867` → after: `L4867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4867) · [Before (L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4867)

```diff
-         pt && tt !== this.writtenPublicLobby && ((0, rt.jg)(pt, 0, tt ? 1 : 0) ? this.writtenPublicLobby = tt : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         nN && NN !== this.writtenPublicLobby && ((0, BN.hg)(nN, 0, NN ? 1 : 0) ? this.writtenPublicLobby = NN : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 498. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4871` → after: `L4871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4871) · [Before (L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4871)

```diff
-         pt && ((0, rt.ag)(pt, 0, null === tt ? 0 : 1, null === tt ? LR : hR.encode(tt)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         nN && ((0, BN._f)(nN, 0, null === NN ? 0 : 1, null === NN ? VO : OO.encode(NN)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 499. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4881` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4881) · [Before (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4881)

```diff
-             this.Km(ht)
+             this.Yr(eN)
```

#### 500. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4887` → after: `L4887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4887) · [Before (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4887)

```diff
-           bt.m.bm(tt, pt)
+           uN.k.dr(NN, nN)
```

#### 501. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4894` → after: `L4894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4894) · [Before (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4894)

```diff
-           this.Km(tt)
+           this.Yr(NN)
```

#### 502. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4901` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4901) · [Before (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4901)

```diff
-           this.Km(tt)
+           this.Yr(NN)
```

#### 503. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4906` → after: `L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4906) · [Before (L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4906)

```diff
-         this.sessionLive = !1, this.localPhysicsType = Ct.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = bN.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 504. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4936` → after: `L4936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4936) · [Before (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4936)

```diff
-         void 0 !== pt && this.Km(pt)
+         void 0 !== nN && this.Yr(nN)
```

#### 505. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4946` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4946) · [Before (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4946)

```diff
-             ht ? this.onError(Rt) : this.Km(Rt)
+             eN ? this.onError(ON) : this.Yr(ON)
```

#### 506. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4954` → after: `L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4954) · [Before (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4954)

```diff
-           this.Km(pt)
+           this.Yr(nN)
```

#### 507. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4960` → after: `L4960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4960) · [Before (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4960)

```diff
-       return tt === rt.hd ? null : String(tt)
+       return NN === BN.$c ? null : String(NN)
```

#### 508. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4964` → after: `L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4964) · [Before (L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4964)

```diff
-       tt.Pm(Tt.wd)
+       NN.kr(dN.Gd)
```

#### 509. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4988-L4993` → after: `L4988-L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4988-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4988-L4993) · [Before (L4988-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4988-L4993)

```diff
-     var mR = ht(43298),
-       TR = ht(40321),
-       OR = ht(7199),
-       rR = ht(40351),
-       fR = ht(40308),
-       KR = ht(40338);
+     var LO = eN(43300),
+       BO = eN(40333),
+       jO = eN(7287),
+       TO = eN(40369),
+       hO = eN(40324),
+       RO = eN(40355);
```

#### 510. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4997` → after: `L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4997) · [Before (L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4997)

```diff
-           src: [...(0, fR.s)(tt).src],
+           src: [...(0, hO.q)(NN).src],
```

#### 511. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5002) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5002)

```diff
-       return pt.load = () => (pt._preload = !0, (0, KR.f)(tt), ht()), pt
+       return nN.load = () => (nN._preload = !0, (0, RO.h)(NN), eN()), nN
```

#### 512. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5030` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5030) · [Before (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5030)

```diff
-         (0, rR.c)(tt)
+         (0, TO.d)(NN)
```

#### 513. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5036-L5037` → after: `L5036-L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5036-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5036-L5037) · [Before (L5036-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5036-L5037)

```diff
-     var QR = ht(40628),
-       YR = ht(43580);
+     var iO = eN(40653),
+       wO = eN(43583);
```

#### 514. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5046` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5046) · [Before (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5046)

```diff
-       return DR ??= new YR.b(new QR.d(MR)), DR
+       return bO ??= new wO.d(new iO.h(GO)), bO
```

#### 515. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5055` → after: `L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5055) · [Before (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5055)

```diff
-       Lt.b.get("scriptedCameraFacing") !== tt && Lt.b.set({
+       tN.d.get("scriptedCameraFacing") !== NN && tN.d.set({
```

#### 516. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5059-L5064` → after: `L5059-L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5059-L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5059-L5064) · [Before (L5059-L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5059-L5064)

```diff
-     var XR = ht(12051),
-       sR = ht(11984),
-       dR = ht(43616),
-       WR = ht(45701),
-       uR = ht(5678);
-     const PR = Object.entries(rt.rc).reduce(((tt, pt) => {
+     var yO = eN(12255),
+       CO = eN(12191),
+       MO = eN(43602),
+       DO = eN(45611),
+       pO = eN(5750);
+     const vO = Object.entries(BN.kc).reduce(((NN, nN) => {
```

#### 517. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5071` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5071) · [Before (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5071)

```diff
-       return 0 !== ((null !== (ht = tt.itemFlags[pt]) && void 0 !== ht ? ht : 0) & rt.Pc.Stackable)
+       return 0 !== ((null !== (eN = NN.itemFlags[nN]) && void 0 !== eN ? eN : 0) & BN.Fc.Stackable)
```

#### 518. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5085` → after: `L5085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5085) · [Before (L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5085)

```diff
-           return ht === rt.Tc ? void 0 : ht
+           return eN === BN.Ic ? void 0 : eN
```

#### 519. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5089` → after: `L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5089) · [Before (L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5089)

```diff
-           const Lt = null !== (ht = tt.itemHarvests[pt]) && void 0 !== ht ? ht : 0;
+           const tN = null !== (eN = NN.itemHarvests[nN]) && void 0 !== eN ? eN : 0;
```

#### 520. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5094-L5095` → after: `L5094-L5095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5094-L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5094-L5095) · [Before (L5094-L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5094-L5095)

```diff
-           const Rt = null !== (ht = tt.itemLevels[pt]) && void 0 !== ht ? ht : rt.Tc;
-           return Rt !== rt.Tc ? Rt : null !== (Lt = (0, BL.harvestsNullLevelOf)(pt)) && void 0 !== Lt ? Lt : void 0
+           const ON = null !== (eN = NN.itemLevels[nN]) && void 0 !== eN ? eN : BN.Ic;
+           return ON !== BN.Ic ? ON : null !== (tN = (0, wt.harvestsNullLevelOf)(nN)) && void 0 !== tN ? tN : void 0
```

#### 521. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5116` → after: `L5116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5116) · [Before (L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5116)

```diff
-           if (void 0 === pt) throw new Error(`No item is named ${tt}, an item's root`);
+           if (void 0 === nN) throw new Error(`No item is named ${NN}, an item's root`);
```

#### 522. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5127-L5134` → after: `L5127-L5134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5127-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5127-L5134) · [Before (L5127-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5127-L5134)

```diff
-           blockFlags: vR(Rt, rt.H.BYTES, rt.H.flags),
-           blockHarvestTypes: vR(Rt, rt.H.BYTES, rt.H.harvestType),
-           blockHarvestLevels: vR(Rt, rt.H.BYTES, rt.H.harvestLevel),
-           blockAttachedTops: ZR(Rt, rt.H.BYTES, rt.H.attachedTop),
-           itemFlags: vR(At, rt.Sc.BYTES, rt.Sc.flags),
-           itemHarvests: vR(At, rt.Sc.BYTES, rt.Sc.harvests),
-           itemLevels: vR(At, rt.Sc.BYTES, rt.Sc.level)
-         }, (0, uR.j)(Object.freeze(Lt)), (0, WR.d)()
+           blockFlags: UO(ON, BN.B.BYTES, BN.B.flags),
+           blockHarvestTypes: UO(ON, BN.B.BYTES, BN.B.harvestType),
+           blockHarvestLevels: UO(ON, BN.B.BYTES, BN.B.harvestLevel),
+           blockAttachedTops: QO(ON, BN.B.BYTES, BN.B.attachedTop),
+           itemFlags: UO(VN, BN.Gc.BYTES, BN.Gc.flags),
+           itemHarvests: UO(VN, BN.Gc.BYTES, BN.Gc.harvests),
+           itemLevels: UO(VN, BN.Gc.BYTES, BN.Gc.level)
+         }, (0, pO.k)(Object.freeze(tN)), (0, DO.d)()
```

#### 523. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5137-L5139` → after: `L5137-L5139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5137-L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5137-L5139) · [Before (L5137-L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5137-L5139)

```diff
-         if ("number" === typeof tt) return void 0 === (0, uR.d)(tt) ? void 0 : tt;
-         const pt = (0, uR.c)(tt);
-         return void 0 === pt && FR.test(tt) ? void 0 === (0, uR.d)(+tt) ? void 0 : +tt : pt
+         if ("number" === typeof NN) return void 0 === (0, pO.h)(NN) ? void 0 : NN;
+         const nN = (0, pO.d)(NN);
+         return void 0 === nN && SO.test(NN) ? void 0 === (0, pO.h)(+NN) ? void 0 : +NN : nN
```

#### 524. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5142` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5142) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5142)

```diff
-         if (!tt || tt === XR.b) return XR.c;
+         if (!NN || NN === yO.d) return yO.h;
```

#### 525. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5144` → after: `L5144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5144) · [Before (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5144)

```diff
-         if (void 0 === pt) throw new Error(`Item ${tt} not found in registry`);
+         if (void 0 === nN) throw new Error(`Item ${NN} not found in registry`);
```

#### 526. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5148)

```diff
-         return 0 !== tt && void 0 !== (0, uR.d)(tt) ? this.metaOf(tt).rootId : tt
+         return 0 !== NN && void 0 !== (0, pO.h)(NN) ? this.metaOf(NN).rootId : NN
```

#### 527. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5151` → after: `L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5151) · [Before (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5151)

```diff
-         return this.metas[tt] ??= (0, sR.j)((0, uR.d)(tt), tt, this.rootIdOf, (0, BL.rootMetaDescOf)(tt))
+         return this.metas[NN] ??= (0, CO.o)((0, pO.h)(NN), NN, this.rootIdOf, (0, wt.rootMetaDescOf)(NN))
```

#### 528. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5154) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5154)

```diff
-         if (!tt || tt === XR.b) return 0;
+         if (!NN || NN === yO.d) return 0;
```

#### 529. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5156` → after: `L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5156) · [Before (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5156)

```diff
-         if (void 0 === pt) throw new Error(`Invalid block name. You sent ${tt}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
+         if (void 0 === nN) throw new Error(`Invalid block name. You sent ${NN}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
```

#### 530. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5160` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5160) · [Before (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5160)

```diff
-         if (!tt || tt === XR.b) return XR.b;
+         if (!NN || NN === yO.d) return yO.d;
```

#### 531. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5162-L5163` → after: `L5162-L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5162-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5162-L5163) · [Before (L5162-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5162-L5163)

```diff
-         if (void 0 === pt) throw new Error(`Item ${tt} not found in registry`);
-         return (0, uR.d)(pt)
+         if (void 0 === nN) throw new Error(`Item ${NN} not found in registry`);
+         return (0, pO.h)(nN)
```

#### 532. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5167` → after: `L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5167) · [Before (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5167)

```diff
-         if (tt === XR.b) return 0;
+         if (NN === yO.d) return 0;
```

#### 533. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5171-L5172` → after: `L5171-L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5171-L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5171-L5172) · [Before (L5171-L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5171-L5172)

```diff
-             Lt = pt > 0 ? (0, uR.c)(tt.slice(0, pt)) : void 0;
-           ht = void 0 !== Lt && this.isBlockId(Lt) && (0, BL.rootMetaDescOf)(Lt) === tt ? Lt : void 0
+             tN = nN > 0 ? (0, pO.d)(NN.slice(0, nN)) : void 0;
+           eN = void 0 !== tN && this.isBlockId(tN) && (0, wt.rootMetaDescOf)(tN) === NN ? tN : void 0
```

#### 534. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5175` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5175) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5175)

```diff
-         if (!pt) throw new Error(`Invalid block name. You sent ${tt}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!nN) throw new Error(`Invalid block name. You sent ${NN}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 535. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5182` → after: `L5182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5182) · [Before (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5182)

```diff
-         return 0 !== tt && (0, uR.d)(tt) || XR.b
+         return 0 !== NN && (0, pO.h)(NN) || yO.d
```

#### 536. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5190` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5190) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5190)

```diff
-           name: (0, uR.d)(pt),
+           name: (0, pO.h)(nN),
```

#### 537. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5202` → after: `L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5202) · [Before (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5202)

```diff
-             Lt = this.options.get((0, dR.e)(ht, pt));
+             tN = this.options.get((0, MO.f)(eN, nN));
```

#### 538. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5216-L5217` → after: `L5216-L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5216-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5216-L5217) · [Before (L5216-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5216-L5217)

```diff
-           throw new Error(`ClientApi.${tt} is not available yet in the wasm client (${pt})`)
-         }(`getItemStat("${tt}")`, `a table of the stat: the wasm client answers ${Object.keys(nR).join(", ")}`), pt
+           throw new Error(`ClientApi.${NN} is not available yet in the wasm client (${nN})`)
+         }(`getItemStat("${NN}")`, `a table of the stat: the wasm client answers ${Object.keys(kO).join(", ")}`), nN
```

#### 539. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5222` → after: `L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5222) · [Before (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5222)

```diff
-         return null !== Rt && void 0 !== Rt || "displayName" !== pt ? Rt : this.getItemName(tt)
+         return null !== ON && void 0 !== ON || "displayName" !== nN ? ON : this.getItemName(NN)
```

#### 540. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5228` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5228) · [Before (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5228)

```diff
-         return this.getClientOption(`${tt}GunStats`)
+         return this.getClientOption(`${NN}GunStats`)
```

#### 541. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5235` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5235) · [Before (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5235)

```diff
-         return 0 !== ((null !== (pt = this.props.blockFlags[tt]) && void 0 !== pt ? pt : 0) & rt.G.Solid)
+         return 0 !== ((null !== (nN = this.props.blockFlags[NN]) && void 0 !== nN ? nN : 0) & BN.A.Solid)
```

#### 542. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5242` → after: `L5242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5242) · [Before (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5242)

```diff
-         return 0 !== ((null !== (pt = this.props.blockFlags[tt]) && void 0 !== pt ? pt : 0) & rt.G.Fluid)
+         return 0 !== ((null !== (nN = this.props.blockFlags[NN]) && void 0 !== nN ? nN : 0) & BN.A.Fluid)
```

#### 543. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5246` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5246) · [Before (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5246)

```diff
-         return 0 !== ((null !== (pt = this.props.blockFlags[tt]) && void 0 !== pt ? pt : 0) & rt.G.PlaceOver)
+         return 0 !== ((null !== (nN = this.props.blockFlags[NN]) && void 0 !== nN ? nN : 0) & BN.A.PlaceOver)
```

#### 544. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5250` → after: `L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5250) · [Before (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5250)

```diff
-         return null !== (pt = this.props.blockAttachedTops[tt]) && void 0 !== pt ? pt : 0
+         return null !== (nN = this.props.blockAttachedTops[NN]) && void 0 !== nN ? nN : 0
```

#### 545. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5267-L5269` → after: `L5267-L5269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5267-L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5267-L5269) · [Before (L5267-L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5267-L5269)

```diff
-               for (let tt = 0; tt + rt.ge.BYTES <= At; tt += rt.ge.BYTES) Ut.push(Object.freeze({
-                 item: pt.nameOfId(rt.ge.item(bt, tt)),
-                 amt: rt.ge.amount(bt, tt)
+               for (let NN = 0; NN + BN.fe.BYTES <= VN; NN += BN.fe.BYTES) KN.push(Object.freeze({
+                 item: nN.nameOfId(BN.fe.item(uN, NN)),
+                 amt: BN.fe.amount(uN, NN)
```

#### 546. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5289-L5294` → after: `L5289-L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5289-L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5289-L5294) · [Before (L5289-L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5289-L5294)

```diff
-     var xR = ht(40044),
-       HR = ht(37414),
-       VR = ht(37581),
-       cR = ht(11620),
-       zR = ht(40530),
-       aR = ht(44344),
+     var PO = eN(40030),
+       EO = eN(37391),
+       mO = eN(37575),
+       WO = eN(11812),
+       zO = eN(40561),
+       qO = eN(44303),
```

#### 547. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5303` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5303) · [Before (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5303)

```diff
-       return pt.byteLength < Tt.Jc ? pt : pt.subarray(0, Tt.Jc - 1)
+       return nN.byteLength < dN.Lc ? nN : nN.subarray(0, dN.Lc - 1)
```

#### 548. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5311` → after: `L5311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5311) · [Before (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5311)

```diff
-         this.keyframesVersion = SR, this.reloadFrom = null !== (tt = null === (pt = this.view()) || void 0 === pt ? void 0 : pt.version) && void 0 !== tt ? tt : SR
+         this.keyframesVersion = NV, this.reloadFrom = null !== (NN = null === (nN = this.view()) || void 0 === nN ? void 0 : nN.version) && void 0 !== NN ? NN : NV
```

#### 549. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5314` → after: `L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5314) · [Before (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5314)

```diff
-         const pt = 1 === this.deps.core.jGt(tt);
+         const nN = 1 === this.deps.core.jHN(NN);
```

#### 550. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5339` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5339) · [Before (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5339)

```diff
-         const pt = rt.y.replayViewPtr(this.deps.apiView(), 0);
+         const nN = BN.v.replayViewPtr(this.deps.apiView(), 0);
```

#### 551. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5341-L5342` → after: `L5341-L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5341-L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5341-L5342) · [Before (L5341-L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5341-L5342)

```diff
-         const ht = new DataView(this.deps.buffer(), pt, rt.Yd.BYTES),
-           Lt = rt.Yd.version(ht, 0),
+         const eN = new DataView(this.deps.buffer(), nN, BN._d.BYTES),
+           tN = BN._d.version(eN, 0),
```

#### 552. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5345` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5345) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5345)

```diff
-         const At = rt.Yd.markIn(ht, 0),
+         const VN = BN._d.markIn(eN, 0),
```

#### 553. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5348-L5353` → after: `L5348-L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5348-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5348-L5353) · [Before (L5348-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5348-L5353)

```diff
-             state: rt.Yd.state(ht, 0),
-             cameraMode: null !== (tt = ER.d[rt.Yd.cameraMode(ht, 0)]) && void 0 !== tt ? tt : "recording",
-             Pm: rt.Yd.Pm(ht, 0),
-             totalTicks: rt.Yd.totalTicks(ht, 0),
-             speed: rt.Yd.speed(ht, 0),
-             mark: At === rt.Wd ? null : {
+             state: BN._d.state(eN, 0),
+             cameraMode: null !== (NN = AO.d[BN._d.cameraMode(eN, 0)]) && void 0 !== NN ? NN : "recording",
+             kr: BN._d.kr(eN, 0),
+             totalTicks: BN._d.totalTicks(eN, 0),
+             speed: BN._d.speed(eN, 0),
+             mark: VN === BN.Zd ? null : {
```

#### 554. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5355` → after: `L5355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5355) · [Before (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5355)

```diff
-               outTick: rt.Yd.markOut(ht, 0)
+               outTick: BN._d.markOut(eN, 0)
```

#### 555. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5357` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5357) · [Before (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5357)

```diff
-             editVersion: rt.Yd.editVersion(ht, 0)
+             editVersion: BN._d.editVersion(eN, 0)
```

#### 556. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5365` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5365) · [Before (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5365)

```diff
-         const pt = this.reloadFrom === SR && tt.state !== Tt.nd.Cropping && tt.state !== Tt.nd.None,
+         const nN = this.reloadFrom === NV && NN.state !== dN.vd.Cropping && NN.state !== dN.vd.None,
```

#### 557. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5370` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5370) · [Before (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5370)

```diff
-         } = this.deps, Rt = Lt.mGt(), At = Lt.ii(), bt = [];
+         } = this.deps, ON = tN.AKN(), VN = tN.dh(), uN = [];
```

#### 558. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5372` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5372) · [Before (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5372)

```diff
-           const tt = new DataView(this.deps.buffer(), At, Rt * Tt.xc);
+           const NN = new DataView(this.deps.buffer(), VN, ON * dN.zc);
```

#### 559. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5374)

```diff
-             const ht = pt * Tt.xc,
+             const eN = nN * dN.zc,
```

#### 560. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5377-L5380` → after: `L5377-L5380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5377-L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5377-L5380) · [Before (L5377-L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5377-L5380)

```diff
-               Pm: tt.getUint32(ht + Tt.Ic, !0),
-               position: [Lt(Tt.Ec), Lt(Tt.Ec + 8), Lt(Tt.Ec + 16)],
-               direction: [Lt(Tt.zc), Lt(Tt.zc + 8), Lt(Tt.zc + 16)],
-               easing: [Lt(Tt.Bc), Lt(Tt.Bc + 8), Lt(Tt.Bc + 16), Lt(Tt.Bc + 24)]
+               kr: NN.getUint32(eN + dN.Jc, !0),
+               position: [tN(dN.Fc), tN(dN.Fc + 8), tN(dN.Fc + 16)],
+               direction: [tN(dN.Ac), tN(dN.Ac + 8), tN(dN.Ac + 16)],
+               easing: [tN(dN.Dc), tN(dN.Dc + 8), tN(dN.Dc + 16), tN(dN.Dc + 24)]
```

#### 561. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5388` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5388) · [Before (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5388)

```diff
-           pt = [rt.y.eye(tt, 0, 0), rt.y.eye(tt, 0, 1), rt.y.eye(tt, 0, 2)];
+           nN = [BN.v.eye(NN, 0, 0), BN.v.eye(NN, 0, 1), BN.v.eye(NN, 0, 2)];
```

#### 562. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5392` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5392) · [Before (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5392)

```diff
-         }(rt.y.heading(tt, 0), rt.y.pitch(tt, 0)))
+         }(BN.v.heading(NN, 0), BN.v.pitch(NN, 0)))
```

#### 563. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5395` → after: `L5395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5395) · [Before (L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5395)

```diff
-         return this.deps.replay.setKeyframe(tt.Pm, Float64Array.from([...tt.position, ...tt.direction, ...tt.easing]))
+         return this.deps.replay.setKeyframe(NN.kr, Float64Array.from([...NN.position, ...NN.direction, ...NN.easing]))
```

#### 564. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5405` → after: `L5405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5405) · [Before (L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5405)

```diff
-         return this.deps.replay.setMark(null !== (pt = null === tt || void 0 === tt ? void 0 : tt.inTick) && void 0 !== pt ? pt : -1, null !== (ht = null === tt || void 0 === tt ? void 0 : tt.outTick) && void 0 !== ht ? ht : -1)
+         return this.deps.replay.setMark(null !== (nN = null === NN || void 0 === NN ? void 0 : NN.inTick) && void 0 !== nN ? nN : -1, null !== (eN = null === NN || void 0 === NN ? void 0 : NN.outTick) && void 0 !== eN ? eN : -1)
```

#### 565. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5422` → after: `L5422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5422) · [Before (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5422)

```diff
-         return null !== ht && (0, rt.Hf)(ht, 0, tt, null === pt ? JR : tA.encode(pt))
+         return null !== eN && (0, BN.Df)(eN, 0, NN, null === nN ? nV : eV.encode(nN))
```

#### 566. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5427)

```diff
-         return null !== Rt && (0, rt.Af)(Rt, 0, pt, ht, At, tA.encode(tt))
+         return null !== ON && (0, BN.zf)(ON, 0, nN, eN, VN, eV.encode(NN))
```

#### 567. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5431` → after: `L5431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5431) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5431)

```diff
-         return null !== Rt && (0, rt.Lf)(Rt, 0, tt, pt, Math.max(0, ht), tA.encode(Lt))
+         return null !== ON && (0, BN.Ef)(ON, 0, NN, nN, Math.max(0, eN), eV.encode(tN))
```

#### 568. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5439` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5439) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5439)

```diff
-                 return tt + rL.Bb + (null !== (ht = null === pt || void 0 === pt ? void 0 : pt.byteLength) && void 0 !== ht ? ht : 0)
+                 return NN + jt.zb + (null !== (eN = null === nN || void 0 === nN ? void 0 : nN.byteLength) && void 0 !== eN ? eN : 0)
```

#### 569. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5446` → after: `L5446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5446) · [Before (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5446)

```diff
-               Lt.setUint16(Rt, null !== (At = null === bt || void 0 === bt ? void 0 : bt.byteLength) && void 0 !== At ? At : Tt.Jc, !0), Rt += rL.Bb, null !== bt && (ht.set(bt, Rt), Rt += bt.byteLength)
+               tN.setUint16(ON, null !== (VN = null === uN || void 0 === uN ? void 0 : uN.byteLength) && void 0 !== VN ? VN : dN.Lc, !0), ON += jt.zb, null !== uN && (eN.set(uN, ON), ON += uN.byteLength)
```

#### 570. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5450` → after: `L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5450) · [Before (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5450)

```diff
-         return null !== At && (0, rt.Ef)(At, 0, null !== (Lt = tt.id) && void 0 !== Lt ? Lt : rt.jd, null !== (Rt = pt.id) && void 0 !== Rt ? Rt : rt.jd, bt)
+         return null !== VN && (0, BN.Cf)(VN, 0, null !== (tN = NN.id) && void 0 !== tN ? tN : BN.dd, null !== (ON = nN.id) && void 0 !== ON ? ON : BN.dd, uN)
```

#### 571. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5461` → after: `L5461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5461) · [Before (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5461)

```diff
-         this.deps.core.UGt()
+         this.deps.core.mKN()
```

#### 572. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5474` → after: `L5474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5474) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5474)

```diff
-         this.deps = tt, this.state = YL.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (pt = tt.now) && void 0 !== pt ? pt : () => performance.now()
+         this.deps = NN, this.state = it.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (nN = NN.now) && void 0 !== nN ? nN : () => performance.now()
```

#### 573. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5492` → after: `L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5492) · [Before (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5492)

```diff
-         this.live && (this.state.recording || !0 !== (null === (tt = (pt = this.deps).viewerOpen) || void 0 === tt ? void 0 : tt.call(pt))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Tt.Wc.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (NN = (nN = this.deps).viewerOpen) || void 0 === NN ? void 0 : NN.call(nN))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(dN.cd.ToggleRecording)) : this. … [truncated]
```

#### 574. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5495` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5495) · [Before (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5495)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Tt.Wc.SaveClip) : this.deps.notify(cR.b.appCantSave) : this.deps.notify(cR.b.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(dN.cd.SaveClip) : this.deps.notify(WO.e.appCantSave) : this.deps.notify(WO.e.clippingNotOn)
```

#### 575. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5498` → after: `L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5498) · [Before (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5498)

```diff
-         this.live && this.deps.client.recorderControl(tt ? Tt.Wc.ViewerOpened : Tt.Wc.ViewerClosed)
+         this.live && this.deps.client.recorderControl(NN ? dN.cd.ViewerOpened : dN.cd.ViewerClosed)
```

#### 576. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5524` → after: `L5524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5524) · [Before (L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5524)

```diff
-         this.deps.client.recorderOption(tt, void 0 === pt || null === pt ? null : null !== (ht = JSON.stringify(pt)) && void 0 !== ht ? ht : null)
+         this.deps.client.recorderOption(NN, void 0 === nN || null === nN ? null : null !== (eN = JSON.stringify(nN)) && void 0 !== eN ? eN : null)
```

#### 577. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5553` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5553) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5553)

```diff
-         } = this.deps, Rt = cR.b;
+         } = this.deps, ON = WO.e;
```

#### 578. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5555` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5555) · [Before (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5555)

```diff
-           case Tt.Tc.RecordingStarted:
+           case dN._c.RecordingStarted:
```

#### 579. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5562-L5563` → after: `L5562-L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5562-L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5562-L5563) · [Before (L5562-L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5562-L5563)

```diff
-           case Tt.Tc.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && Lt(Rt.recordingStopped), this.saveState(Tt.ed.Recording, "saving");
+           case dN._c.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && tN(ON.recordingStopped), this.saveState(dN.pd.Recording, "saving");
```

#### 580. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5565` → after: `L5565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5565) · [Before (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5565)

```diff
-           case Tt.Tc.RecordingDiscarded:
+           case dN._c.RecordingDiscarded:
```

#### 581. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5568` → after: `L5568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5568) · [Before (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5568)

```diff
-           case Tt.Tc.RecordingTurnedOff:
+           case dN._c.RecordingTurnedOff:
```

#### 582. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5571` → after: `L5571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5571) · [Before (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5571)

```diff
-           case Tt.Tc.LimitReached:
+           case dN._c.LimitReached:
```

#### 583. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5574-L5575` → after: `L5574-L5575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5574-L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5574-L5575) · [Before (L5574-L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5574-L5575)

```diff
-           case Tt.Tc.ClipSaved:
-             this.saveState(Tt.ed.Clip, "saving");
+           case dN._c.ClipSaved:
+             this.saveState(dN.pd.Clip, "saving");
```

#### 584. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5577` → after: `L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5577) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5577)

```diff
-           case Tt.Tc.ClipEmpty:
+           case dN._c.ClipEmpty:
```

#### 585. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5580` → after: `L5580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5580) · [Before (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5580)

```diff
-           case Tt.Tc.ClippingNotOn:
+           case dN._c.ClippingNotOn:
```

#### 586. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5583` → after: `L5583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5583) · [Before (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5583)

```diff
-           case Tt.Tc.Disallowed:
+           case dN._c.Disallowed:
```

#### 587. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5586` → after: `L5586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5586) · [Before (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5586)

```diff
-           case Tt.Tc.ClippingOn:
+           case dN._c.ClippingOn:
```

#### 588. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5593` → after: `L5593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5593) · [Before (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5593)

```diff
-           case Tt.Tc.ClippingOff:
+           case dN._c.ClippingOff:
```

#### 589. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5600` → after: `L5600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5600) · [Before (L5600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5600)

```diff
-           case Tt.Tc.ClipSettingsChanged:
+           case dN._c.ClipSettingsChanged:
```

#### 590. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5606` → after: `L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5606) · [Before (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5606)

```diff
-           case Tt.Tc.SaveBusy:
+           case dN._c.SaveBusy:
```

#### 591. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5609` → after: `L5609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5609) · [Before (L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5609)

```diff
-           case Tt.Tc.CloseViewerFirst:
+           case dN._c.CloseViewerFirst:
```

#### 592. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5614-L5615` → after: `L5614-L5615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5614-L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5614-L5615) · [Before (L5614-L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5614-L5615)

```diff
-         if (!this.deps.canDownload()) return this.saveState(tt, "failed"), void this.deps.notify(cR.b.appCantSave);
-         this.deps.download(pt), this.saveState(tt, "done"), this.deps.notify(tt === Tt.ed.Clip ? cR.b.clipSaved : cR.b.recordingSaved)
+         if (!this.deps.canDownload()) return this.saveState(NN, "failed"), void this.deps.notify(WO.e.appCantSave);
+         this.deps.download(nN), this.saveState(NN, "done"), this.deps.notify(NN === dN.pd.Clip ? WO.e.clipSaved : WO.e.recordingSaved)
```

#### 593. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5618` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5618) · [Before (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5618)

```diff
-         this.saveState(tt, "failed"), this.deps.notify(tt === Tt.ed.Clip ? cR.b.clipFailed : cR.b.recordingFailed)
+         this.saveState(NN, "failed"), this.deps.notify(NN === dN.pd.Clip ? WO.e.clipFailed : WO.e.recordingFailed)
```

#### 594. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5621` → after: `L5621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5621) · [Before (L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5621)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(YL.c)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(it.d)
```

#### 595. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5643` → after: `L5643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5643) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5643)

```diff
-         if (pt + rL.Bb > ht) return null;
+         if (nN + jt.zb > eN) return null;
```

#### 596. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5645` → after: `L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5645) · [Before (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5645)

```diff
-         if (pt += rL.Bb, Lt !== Tt.Jc) {
+         if (nN += jt.zb, tN !== dN.Lc) {
```

#### 597. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5650` → after: `L5650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5650) · [Before (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5650)

```diff
-       return pt === ht ? Rt : null
+       return nN === eN ? ON : null
```

#### 598. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5667` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5667) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5667)

```diff
-               case Tt.id.Cleared:
+               case dN.rd.Cleared:
```

#### 599. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5669` → after: `L5669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5669) · [Before (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5669)

```diff
-               case Tt.id.Text:
+               case dN.rd.Text:
```

#### 600. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5671` → after: `L5671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5671) · [Before (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5671)

```diff
-               case Tt.id.Int:
+               case dN.rd.Int:
```

#### 601. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5673` → after: `L5673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5673) · [Before (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5673)

```diff
-               case Tt.id.Double:
+               case dN.rd.Double:
```

#### 602. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5688` → after: `L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5688) · [Before (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5688)

```diff
-               case Tt.md.FlyingText: {
+               case dN.td.FlyingText: {
```

#### 603. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5692-L5693` → after: `L5692-L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5692-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5692-L5693) · [Before (L5692-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5692-L5693)

```diff
-                   sA: ht,
-                   XA: Lt,
+                   vV: eN,
+                   pV: tN,
```

#### 604. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5698` → after: `L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5698) · [Before (L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5698)

```diff
-               case Tt.md.PlayerKilled: {
+               case dN.td.PlayerKilled: {
```

#### 605. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5708` → after: `L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5708) · [Before (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5708)

```diff
-               case Tt.md.Killfeed: {
+               case dN.td.Killfeed: {
```

#### 606. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5750` → after: `L5750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5750) · [Before (L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5750)

```diff
-       return (tt, pt, At, bt) => !(tt < Tt.V.ReplayFailed || tt > Tt.V.RecorderEvent) && (ht = pt, Lt = !0, (0, rt.se)(tt, pt, At, bt, Rt) && Lt)
+       return (NN, nN, VN, uN) => !(NN < dN.U.ReplayFailed || NN > dN.U.RecorderEvent) && (eN = nN, tN = !0, (0, BN.ze)(NN, nN, VN, uN, ON) && tN)
```

#### 607. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5766` → after: `L5766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5766) · [Before (L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5766)

```diff
-               if (Rt + Tt.R > ht.byteLength) throw new Error(`the recorder module's events end mid-head at ${Rt}`);
+               if (ON + dN.S > eN.byteLength) throw new Error(`the recorder module's events end mid-head at ${ON}`);
```

#### 608. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5770-L5772` → after: `L5770-L5772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5770-L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5770-L5772) · [Before (L5770-L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5770-L5772)

```diff
-                 Ut = Rt + Tt.R;
-               if (Ut + bt > ht.byteLength || !pt(At, Lt, Ut, bt)) throw new Error(`the recorder module wrote a malformed event ${At} (${bt} bytes) at ${Rt}`);
-               Rt = Ut + (0, Tt.oe)(bt)
+                 KN = ON + dN.S;
+               if (KN + uN > eN.byteLength || !nN(VN, tN, KN, uN)) throw new Error(`the recorder module wrote a malformed event ${VN} (${uN} bytes) at ${ON}`);
+               ON = KN + (0, dN.He)(uN)
```

#### 609. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5790` → after: `L5790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5790) · [Before (L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5790)

```diff
-         const ht = null !== (pt = this.parts.get(tt.save)) && void 0 !== pt ? pt : [];
+         const eN = null !== (nN = this.parts.get(NN.save)) && void 0 !== nN ? nN : [];
```

#### 610. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5814` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5814) · [Before (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5814)

```diff
-       return ht.e(82).then((() => ht(68392)))
+       return eN.e(82).then((() => eN(68482)))
```

#### 611. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5835` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5835) · [Before (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5835)

```diff
-           canDownload: null !== (pt = tt.canDownload) && void 0 !== pt ? pt : () => !0,
+           canDownload: null !== (nN = NN.canDownload) && void 0 !== nN ? nN : () => !0,
```

#### 612. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5841` → after: `L5841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5841) · [Before (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5841)

```diff
-             pt === Tt.ed.Edited ? null === (Lt = this.viewer) || void 0 === Lt || Lt.saveDone(ht) : this.recorder.fileReady(pt, ht)
+             nN === dN.pd.Edited ? null === (tN = this.viewer) || void 0 === tN || tN.saveDone(eN) : this.recorder.fileReady(nN, eN)
```

#### 613. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5873` → after: `L5873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5873) · [Before (L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5873)

```diff
-               case Tt.Tc.FileDiscarded:
+               case dN._c.FileDiscarded:
```

#### 614. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5876` → after: `L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5876) · [Before (L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5876)

```diff
-               case Tt.Tc.SaveFailed:
+               case dN._c.SaveFailed:
```

#### 615. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5879` → after: `L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5879) · [Before (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5879)

```diff
-               case Tt.Tc.SaveBusy:
+               case dN._c.SaveBusy:
```

#### 616. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5902` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5902) · [Before (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5902)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (tt = this.deps.loadViewer) && void 0 !== tt ? tt : kA)().catch((tt => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (NN = this.deps.loadViewer) && void 0 !== NN ? NN : dV)().catch((NN => {
```

#### 617. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5920` → after: `L5920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5920) · [Before (L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5920)

```diff
-           tt > 0 && this.recorder.Pm()
+           NN > 0 && this.recorder.kr()
```

#### 618. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5932` → after: `L5932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5932) · [Before (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5932)

```diff
-         tt === Tt.ed.Edited ? null === (pt = this.viewer) || void 0 === pt || pt.saveFailed(!1) : this.recorder.failed(tt)
+         NN === dN.pd.Edited ? null === (nN = this.viewer) || void 0 === nN || nN.saveFailed(!1) : this.recorder.failed(NN)
```

#### 619. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5935-L5938` → after: `L5935-L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5935-L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5935-L5938) · [Before (L5935-L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5935-L5938)

```diff
-     var TA = ht(45451),
-       OA = ht(45463),
-       rA = ht(7150),
-       fA = ht(45604);
+     var BV = eN(45365),
+       jV = eN(45381),
+       TV = eN(7222),
+       hV = eN(45502);
```

#### 620. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5945` → after: `L5945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5945) · [Before (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5945)

```diff
-         const ht = (0, yt.o)(0, performance.now()),
+         const eN = (0, UN.t)(0, performance.now()),
```

#### 621. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5947-L5948` → after: `L5947-L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5947-L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5947-L5948) · [Before (L5947-L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5947-L5948)

```diff
-         (0, fA.i)((() => {
-           (0, yt.r)(Tt.tb.MouseDown, 0, 0, 0, ht), (0, yt.r)(Tt.tb.MouseMove, 0, tt * Lt, pt * Lt, 0), (0, yt.r)(Tt.tb.MouseUp, 0, 0, 0, ht)
+         (0, hV.h)((() => {
+           (0, UN.x)(dN.ob.MouseDown, 0, 0, 0, eN), (0, UN.x)(dN.ob.MouseMove, 0, NN * tN, nN * tN, 0), (0, UN.x)(dN.ob.MouseUp, 0, 0, 0, eN)
```

#### 622. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5953` → after: `L5953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5953) · [Before (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5953)

```diff
-         this.analogue[0] = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.x) && void 0 !== pt ? pt : 0, this.analogue[1] = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.y) && void 0 !== ht ? ht : 0, this.send()
+         this.analogue[0] = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.x) && void 0 !== nN ? nN : 0, this.analogue[1] = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.y) && void 0 !== eN ? eN : 0, this.send()
```

#### 623. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5956-L5957` → after: `L5956-L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5956-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5956-L5957) · [Before (L5956-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5956-L5957)

```diff
-         const ht = "freeCamUp" === tt ? rt.hc.Up : rt.hc.Down;
-         this.keys = pt ? this.keys | ht : this.keys & ~ht, this.send()
+         const eN = "freeCamUp" === NN ? BN.ac.Up : BN.ac.Down;
+         this.keys = nN ? this.keys | eN : this.keys & ~eN, this.send()
```

#### 624. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5964` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5964) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5964)

```diff
-         this.unsent = null !== tt && !(0, rt.Me)(tt, 0, this.analogue, this.keys)
+         this.unsent = null !== NN && !(0, BN.Qe)(NN, 0, this.analogue, this.keys)
```

#### 625. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5967-L5974` → after: `L5967-L5974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5967-L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5967-L5974) · [Before (L5967-L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5967-L5974)

```diff
-     var iA = ht(5979),
-       qA = ht(1180),
-       oA = ht(914),
-       IA = ht(97),
-       QA = ht(11653),
-       YA = ht(37363),
-       BA = ht(1138),
-       DA = ht(11523);
+     var XV = eN(6082),
+       YV = eN(1224),
+       gV = eN(935),
+       JV = eN(125),
+       iV = eN(11846),
+       wV = eN(37337),
+       ZV = eN(1189),
+       bV = eN(11700);
```

#### 626. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5977-L5978` → after: `L5977-L5978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5977-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5977-L5978) · [Before (L5977-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5977-L5978)

```diff
-       const tt = Lt.b.get("clientEscMenuOptions"),
-         pt = (0, qA.G)(tt);
+       const NN = tN.d.get("clientEscMenuOptions"),
+         nN = (0, YV.J)(NN);
```

#### 627. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5980` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5980) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5980)

```diff
-         mouse: (0, IA.isMobile)() ? pt : tt.mouseSensitivity,
+         mouse: (0, JV.isMobile)() ? nN : NN.mouseSensitivity,
```

#### 628. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5982` → after: `L5982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5982) · [Before (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5982)

```diff
-         fovPercent: (0, qA.o)(tt)
+         fovPercent: (0, YV.q)(NN)
```

#### 629. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5989` → after: `L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5989) · [Before (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5989)

```diff
-       return pt > 0 ? tt / pt : 1
+       return nN > 0 ? NN / nN : 1
```

#### 630. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5994` → after: `L5994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5994) · [Before (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5994)

```diff
-         tt.setSoundPrefs(Lt.b.get("soundVolume"), Lt.b.get("soundOnFromAd"))
+         NN.setSoundPrefs(tN.d.get("soundVolume"), tN.d.get("soundOnFromAd"))
```

#### 631. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6003` → after: `L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6003) · [Before (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6003)

```diff
-         } = Lt.b.get("clientEscMenuOptions"), Ut = {
+         } = tN.d.get("clientEscMenuOptions"), KN = {
```

#### 632. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6008` → after: `L6008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6008) · [Before (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6008)

```diff
-           cellLight: (0, iA.h)("cellLight") ? (0, iA.h)("cellLightUnlit") ? "all" : "lit" : "off"
+           cellLight: (0, XV.j)("cellLight") ? (0, XV.j)("cellLightUnlit") ? "all" : "lit" : "off"
```

#### 633. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6010` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6010) · [Before (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6010)

```diff
-         ht && (0, Tt._d)(ht) === (0, Tt._d)(Ut) && ht.fogChunks === At || (ht = Ut, tt.setEnvPrefs(ht))
+         eN && (0, dN.ne)(eN) === (0, dN.ne)(KN) && eN.fogChunks === VN || (eN = KN, NN.setEnvPrefs(eN))
```

#### 634. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6015` → after: `L6015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6015) · [Before (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6015)

```diff
-           const tt = Lt.b.get("clientEscMenuOptions");
+           const NN = tN.d.get("clientEscMenuOptions");
```

#### 635. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6017` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6017) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6017)

```diff
-             nametagsHidden: Lt.b.get("areNametagsHidden"),
+             nametagsHidden: tN.d.get("areNametagsHidden"),
```

#### 636. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6023` → after: `L6023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6023) · [Before (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6023)

```diff
-             ezTowering: tt.ezTowering ? (0, oA.e)() : null,
+             ezTowering: NN.ezTowering ? (0, gV.g)() : null,
```

#### 637. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6026` → after: `L6026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6026) · [Before (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6026)

```diff
-             touchWalk: !(0, DA.f)(),
+             touchWalk: !(0, bV.e)(),
```

#### 638. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6029` → after: `L6029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6029) · [Before (L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6029)

```diff
-             nametagCutDistance: (0, YA.e)()
+             nametagCutDistance: (0, wV.d)()
```

#### 639. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6032` → after: `L6032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6032) · [Before (L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6032)

```diff
-         (0, jt.Ce)(At, pt) || (At = pt, tt.setUiPrefs(pt))
+         (0, GN.Ye)(VN, nN) || (VN = nN, NN.setUiPrefs(nN))
```

#### 640. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6037` → after: `L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6037) · [Before (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6037)

```diff
-         (0, jt.Ce)(Gt, pt) || (Gt = pt, tt.setLookPrefs(pt))
+         (0, GN.Ye)(HN, nN) || (HN = nN, NN.setLookPrefs(nN))
```

#### 641. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6040` → after: `L6040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6040) · [Before (L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6040)

```diff
-       const kt = [(0, bt.o)("appManagerUpdated|soundVolume", pt), (0, bt.o)("appManagerUpdated|soundOnFromAd", pt), (0, bt.o)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const fN = [(0, uN.l)("appManagerUpdated|soundVolume", nN), (0, uN.l)("appManagerUpdated|soundOnFromAd", nN), (0, uN.l)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 642. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6042` → after: `L6042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6042) · [Before (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6042)

```diff
-       })), (0, bt.o)(DA.e, Ut), (0, bt.o)("appManagerUpdated|enabledDebugFeatures", Rt), (0, bt.o)("appManagerUpdated|areNametagsHidden", Ut), (0, bt.o)("appManagerUpdated|showDistantNametags", Ut), (0, qA.K)(et)];
+       })), (0, uN.l)(bV.c, KN), (0, uN.l)("appManagerUpdated|enabledDebugFeatures", ON), (0, uN.l)("appManagerUpdated|areNametagsHidden", KN), (0, uN.l)("appManagerUpdated|showDistantNametags", KN), (0, YV.M)(FN)];
```

#### 643. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6047-L6052` → after: `L6047-L6052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6047-L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6047-L6052) · [Before (L6047-L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6047-L6052)

```diff
-     var lA = ht(45568),
-       XA = ht(45576);
-     var sA = (0, XA.c)("lend"),
-       dA = (0, XA.c)("starting"),
-       WA = (0, XA.c)("generation"),
-       uA = (0, XA.c)("end");
+     var oV = eN(45473),
+       yV = eN(45477);
+     var CV = (0, yV.d)("lend"),
+       MV = (0, yV.d)("starting"),
+       DV = (0, yV.d)("generation"),
+       pV = (0, yV.d)("end");
```

#### 644. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6089` → after: `L6089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6089) · [Before (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6089)

```diff
-           0 !== Ut ? (new Uint8Array(pt.buffer, Ut, bt.length).set(bt), tt.iet(ht.headLen, Lt, Rt) && (At = "sealing")) : At = "tooLarge"
+           0 !== KN ? (new Uint8Array(nN.buffer, KN, uN.length).set(uN), NN.qHN(eN.headLen, tN, ON) && (VN = "sealing")) : VN = "tooLarge"
```

#### 645. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6098` → after: `L6098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6098) · [Before (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6098)

```diff
-             pt = tt.oet(), pt > 0 && (ht = tt.Iet())
+             nN = NN.AHN(), nN > 0 && (eN = NN.NFN())
```

#### 646. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6110)

```diff
-           tt.Qet()
+           NN.nFN()
```

#### 647. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6119` → after: `L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6119) · [Before (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6119)

```diff
-           tt.Qet()
+           NN.nFN()
```

#### 648. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6146` → after: `L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6146) · [Before (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6146)

```diff
-         if (tt.busy() || !nA(tt.memoryBytes(), tt.clipSeconds())) return "km";
+         if (NN.busy() || !kV(NN.memoryBytes(), NN.clipSeconds())) return "jr";
```

#### 649. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6154` → after: `L6154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6154) · [Before (L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6154)

```diff
-         if (!ht) return tt.trapped() ? "trapped" : tt.Wr() ? "Wr" : "failed";
+         if (!eN) return NN.trapped() ? "trapped" : NN.SB() ? "SB" : "failed";
```

#### 650. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6162-L6202` → after: `L6162-L6202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6162-L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6162-L6202) · [Before (L6162-L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6162-L6202)

```diff
-       wA = new Set([Tt.Wc.ToggleRecording, Tt.Wc.SaveClip]);
-     var xA = (0, XA.c)("bindings"),
-       HA = (0, XA.c)("module"),
-       VA = (0, XA.c)("memory"),
-       cA = (0, XA.c)("trapped"),
-       zA = (0, XA.c)("Wr"),
-       aA = (0, XA.c)("recycleDue"),
-       EA = (0, XA.c)("loading"),
-       SA = (0, XA.c)("generation"),
-       JA = (0, XA.c)("viewDrawn"),
-       tb = (0, XA.c)("clip"),
-       pb = (0, XA.c)("session"),
-       hb = (0, XA.c)("control"),
-       Lb = (0, XA.c)("deferred"),
-       Rb = (0, XA.c)("coreU8"),
-       Ab = (0, XA.c)("coreU32"),
- ... (25 more removed lines; see GitHub link above)
+       aV = new Set([dN.cd.ToggleRecording, dN.cd.SaveClip]);
+     var PV = (0, yV.d)("bindings"),
+       EV = (0, yV.d)("module"),
+       mV = (0, yV.d)("memory"),
+       WV = (0, yV.d)("trapped"),
+       zV = (0, yV.d)("SB"),
+       qV = (0, yV.d)("recycleDue"),
+       AV = (0, yV.d)("loading"),
+       Nu = (0, yV.d)("generation"),
+       nu = (0, yV.d)("viewDrawn"),
+       eu = (0, yV.d)("clip"),
+       tu = (0, yV.d)("session"),
+       Ou = (0, yV.d)("control"),
+       Vu = (0, yV.d)("deferred"),
+       uu = (0, yV.d)("coreU8"),
+       Ku = (0, yV.d)("coreU32"),
+ ... (25 more added lines; see GitHub link above)
```

#### 651. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6332` → after: `L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6332) · [Before (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6332)

```diff
-         }, (0, lA.d)(this, Qb)[Qb](Tt.Sc.Prefs, FA(tt, pt)), tt && (0, lA.d)(this, JA)[JA] && (0, lA.d)(this, Tb)[Tb]()
+         }, (0, oV.d)(this, iu)[iu](dN.Xc.Prefs, SV(NN, nN)), NN && (0, oV.d)(this, nu)[nu] && (0, oV.d)(this, Bu)[Bu]()
```

#### 652. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6339` → after: `L6339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6339) · [Before (L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6339)

```diff
-           if (!(0, lA.d)(this, cA)[cA]) return (0, lA.d)(this, HA)[HA] ? void(0, lA.d)(this, Qb)[Qb](Tt.Sc.Control, pt) : ((0, lA.d)(this, hb)[hb] = pt, void(0, lA.d)(this, Tb)[Tb]());
+           if (!(0, oV.d)(this, WV)[WV]) return (0, oV.d)(this, EV)[EV] ? void(0, oV.d)(this, iu)[iu](dN.Xc.Control, nN) : ((0, oV.d)(this, Ou)[Ou] = nN, void(0, oV.d)(this, Bu)[Bu]());
```

#### 653. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6341` → after: `L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6341) · [Before (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6341)

```diff
-         } else(0, lA.d)(this, zA)[zA] || this.deps.coreCommand(Tt.Sc.Control, pt)
+         } else(0, oV.d)(this, zV)[zV] || this.deps.coreCommand(dN.Xc.Control, nN)
```

#### 654. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6347` → after: `L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6347) · [Before (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6347)

```diff
-         (0, lA.d)(this, Qb)[Qb](Tt.Sc.FilePartDone, function(tt, pt) {
+         (0, oV.d)(this, iu)[iu](dN.Xc.FilePartDone, function(NN, nN) {
```

#### 655. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6354` → after: `L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6354) · [Before (L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6354)

```diff
-         return (0, lA.d)(this, Qb)[Qb](Tt.Sc.FileDone, function(tt) {
+         return (0, oV.d)(this, iu)[iu](dN.Xc.FileDone, function(NN) {
```

#### 656. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6369` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6369) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6369)

```diff
-         if (!pt || !ht) return void(null === tt || void 0 === tt || tt.resolve((0, lA.d)(this, cA)[cA] ? "trapped" : "km"));
+         if (!nN || !eN) return void(null === NN || void 0 === NN || NN.resolve((0, oV.d)(this, WV)[WV] ? "trapped" : "jr"));
```

#### 657. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6372` → after: `L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6372) · [Before (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6372)

```diff
-         } = this.deps, Rt = Lt.AGt(2);
+         } = this.deps, ON = tN.PKN(2);
```

#### 658. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6378` → after: `L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6378) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6378)

```diff
-           et = null !== (mt = tt[Rt >>> 2]) && void 0 !== mt ? mt : 0, kt = null !== (Tt = tt[1 + (Rt >>> 2)]) && void 0 !== Tt ? Tt : 0
+           FN = null !== (rN = NN[ON >>> 2]) && void 0 !== rN ? rN : 0, fN = null !== (dN = NN[1 + (ON >>> 2)]) && void 0 !== dN ? dN : 0
```

#### 659. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6385` → after: `L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6385) · [Before (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6385)

```diff
-           At = pt.step(), bt = pt.Det(), Ut = pt.Cet(), Gt = pt.Xet()
+           VN = nN.step(), uN = nN.OFN(), KN = nN.VFN(), HN = nN.uFN()
```

#### 660. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6387` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6387) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6387)

```diff
-           if (!(0, lA.d)(this, sb)[sb](Ot)) throw null === tt || void 0 === tt || tt.resolve("km"), Ot;
+           if (!(0, oV.d)(this, Cu)[Cu](LN)) throw null === NN || void 0 === NN || NN.resolve("jr"), LN;
```

#### 661. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6391` → after: `L6391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6391) · [Before (L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6391)

```diff
-           const tt = Lt.LGt(2, At);
+           const NN = tN.xKN(2, VN);
```

#### 662. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6399` → after: `L6399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6399) · [Before (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6399)

```diff
-             throw null === tt || void 0 === tt || tt.resolve("km"), Ot
+             throw null === NN || void 0 === NN || NN.resolve("jr"), LN
```

#### 663. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6406` → after: `L6406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6406) · [Before (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6406)

```diff
-         if (!(0, lA.d)(this, kb)[kb]() && !(0, lA.d)(this, mb)[mb]()) return (0, lA.d)(this, Yb)[Yb](), void(null === tt || void 0 === tt || tt.resolve("km"));
+         if (!(0, oV.d)(this, du)[du]() && !(0, oV.d)(this, Lu)[Lu]()) return (0, oV.d)(this, wu)[wu](), void(null === NN || void 0 === NN || NN.resolve("jr"));
```

#### 664. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6415` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6415) · [Before (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6415)

```diff
-       (0, lA.d)(this, Qb)[Qb](Tt.Sc.Session, function(tt) {
+       (0, oV.d)(this, iu)[iu](dN.Xc.Session, function(NN) {
```

#### 665. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6467` → after: `L6467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6467) · [Before (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6467)

```diff
-       if (!(0, lA.d)(this, HA)[HA]) return Promise.resolve((0, lA.d)(this, cA)[cA] ? "trapped" : "km");
+       if (!(0, oV.d)(this, EV)[EV]) return Promise.resolve((0, oV.d)(this, WV)[WV] ? "trapped" : "jr");
```

#### 666. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6496` → after: `L6496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6496) · [Before (L6496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6496)

```diff
-           Rt = (0, lA.d)(this, Xb)[Xb]((() => Lt.TGt()));
+           ON = (0, oV.d)(this, yu)[yu]((() => tN.NHN()));
```

#### 667. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6498-L6499` → after: `L6498-L6499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6498-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6498-L6499) · [Before (L6498-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6498-L6499)

```diff
-         const At = this.deps.core.OGt();
-         if (Rt !== At) return await (0, lA.d)(this, jb)[jb](new Error(`recorder port version ${Rt}, the core's ${At}`)), !1;
+         const VN = this.deps.core.nHN();
+         if (ON !== VN) return await (0, oV.d)(this, cu)[cu](new Error(`recorder port version ${ON}, the core's ${VN}`)), !1;
```

#### 668. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6504` → after: `L6504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6504) · [Before (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6504)

```diff
-         if (!(0, lA.d)(this, Xb)[Xb]((() => ((0, lA.d)(this, HA)[HA] = new pt.Wet, (0, lA.d)(this, VA)[VA] = pt.Yet(), !0)))) return !1;
+         if (!(0, oV.d)(this, yu)[yu]((() => ((0, oV.d)(this, EV)[EV] = new nN.KFN, (0, oV.d)(this, mV)[mV] = nN.eFN(), !0)))) return !1;
```

#### 669. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6507` → after: `L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6507) · [Before (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6507)

```diff
-         return (0, lA.d)(this, hb)[hb] = null, tt && (0, lA.d)(this, Qb)[Qb](Tt.Sc.Control, tt), (0, lA.d)(this, qb)[qb]()
+         return (0, oV.d)(this, Ou)[Ou] = null, NN && (0, oV.d)(this, iu)[iu](dN.Xc.Control, NN), (0, oV.d)(this, Yu)[Yu]()
```

#### 670. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6514` → after: `L6514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6514) · [Before (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6514)

```diff
-       return this.deps.core.RGt(0), 1 === this.deps.core.RGt(1) || ((0, lA.d)(this, Yb)[Yb](), this.deps.failed(yA), !1)
+       return this.deps.core.aKN(0), 1 === this.deps.core.aKN(1) || ((0, oV.d)(this, wu)[wu](), this.deps.failed(lV), !1)
```

#### 671. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6518` → after: `L6518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6518) · [Before (L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6518)

```diff
-       (0, lA.d)(this, tb)[tb] && (0, lA.d)(this, Qb)[Qb](Tt.Sc.Prefs, FA((0, lA.d)(this, tb)[tb].on, (0, lA.d)(this, tb)[tb].seconds)), (0, lA.d)(this, pb)[pb] && (0, lA.d)(this, Gb)[Gb]((0, lA.d)(this, pb)[pb])
+       (0, oV.d)(this, eu)[eu] && (0, oV.d)(this, iu)[iu](dN.Xc.Prefs, SV((0, oV.d)(this, eu)[eu].on, (0, oV.d)(this, eu)[eu].seconds)), (0, oV.d)(this, tu)[tu] && (0, oV.d)(this, fu)[fu]((0, oV.d)(this, tu)[tu])
```

#### 672. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6526` → after: `L6526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6526) · [Before (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6526)

```diff
-           return null !== (tt = null === (pt = (0, lA.d)(this, tb)[tb]) || void 0 === pt ? void 0 : pt.seconds) && void 0 !== tt ? tt : 0
+           return null !== (NN = null === (nN = (0, oV.d)(this, eu)[eu]) || void 0 === nN ? void 0 : nN.seconds) && void 0 !== NN ? NN : 0
```

#### 673. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6531` → after: `L6531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6531) · [Before (L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6531)

```diff
-         Wr: () => (0, lA.d)(this, zA)[zA],
+         SB: () => (0, oV.d)(this, zV)[zV],
```

#### 674. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6541` → after: `L6541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6541) · [Before (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6541)

```diff
-         const Rt = ht.Bet(pt.length);
+         const ON = eN.tFN(nN.length);
```

#### 675. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6547` → after: `L6547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6547) · [Before (L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6547)

```diff
-       (0, lA.d)(this, SA)[SA]++, (0, lA.d)(this, Kb)[Kb]("km"), (0, lA.d)(this, Ub)[Ub].stop(), this.deps.core.RGt(0), (0, lA.d)(this, Bb)[Bb](), (0, lA.d)(this, cA)[cA] || ((0, lA.d)(this, xA)[xA] = null, this.deps.unload())
+       (0, oV.d)(this, Nu)[Nu]++, (0, oV.d)(this, Ru)[Ru]("jr"), (0, oV.d)(this, Fu)[Fu].stop(), this.deps.core.aKN(0), (0, oV.d)(this, Zu)[Zu](), (0, oV.d)(this, WV)[WV] || ((0, oV.d)(this, PV)[PV] = null, this.deps.unload())
```

#### 676. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6595` → after: `L6595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6595) · [Before (L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6595)

```diff
-       return tt instanceof WebAssembly.RuntimeError && ((0, lA.d)(this, cA)[cA] = !0, (0, lA.d)(this, HA)[HA] = null, (0, lA.d)(this, VA)[VA] = null, (0, lA.d)(this, bb)[bb] = null, (0, lA.d)(this, xA)[xA] = null, (0, lA.d)(this, hb)[hb] = null, (0, lA.d)(this, Kb)[Kb]("trapped") … [truncated]
+       return NN instanceof WebAssembly.RuntimeError && ((0, oV.d)(this, WV)[WV] = !0, (0, oV.d)(this, EV)[EV] = null, (0, oV.d)(this, mV)[mV] = null, (0, oV.d)(this, Hu)[Hu] = null, (0, oV.d)(this, PV)[PV] = null, (0, oV.d)(this, Ou)[Ou] = null, (0, oV.d)(this, Ru)[Ru]("trapped") … [truncated]
```

#### 677. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6597` → after: `L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6597) · [Before (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6597)

```diff
-     var LU = ht(42943);
+     var VK = eN(42972);
```

#### 678. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6599` → after: `L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6599) · [Before (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6599)

```diff
-       ["skyblock", () => ht.e(66).then((() => ht(42935)))]
+       ["skyblock", () => eN.e(66).then((() => eN(42968)))]
```

#### 679. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6605-L6606` → after: `L6605-L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6605-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6605-L6606) · [Before (L6605-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6605-L6606)

```diff
-         const pt = (0, LU.b)(tt);
-         if (!pt) throw new Error(`${tt}'s replay hook module registered no hook`);
+         const nN = (0, VK.d)(NN);
+         if (!nN) throw new Error(`${NN}'s replay hook module registered no hook`);
```

#### 680. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6686-L6704` → after: `L6686-L6704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6686-L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6686-L6704) · [Before (L6686-L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6686-L6704)

```diff
-     var UU = (0, XA.c)("bindings"),
-       GU = (0, XA.c)("module"),
-       eU = (0, XA.c)("memory"),
-       kU = (0, XA.c)("trapped"),
-       mU = (0, XA.c)("generation"),
-       TU = (0, XA.c)("loading"),
-       OU = (0, XA.c)("lend"),
-       rU = (0, XA.c)("givenUp"),
-       fU = (0, XA.c)("afterSave"),
-       KU = (0, XA.c)("opens"),
-       iU = (0, XA.c)("saveAskedAt"),
-       qU = (0, XA.c)("unload"),
-       oU = (0, XA.c)("dropModule"),
-       IU = (0, XA.c)("loadFailed"),
-       QU = (0, XA.c)("saveReadsBody"),
-       YU = (0, XA.c)("command"),
- ... (3 more removed lines; see GitHub link above)
+     var FK = (0, yV.d)("bindings"),
+       fK = (0, yV.d)("module"),
+       rK = (0, yV.d)("memory"),
+       dK = (0, yV.d)("trapped"),
+       LK = (0, yV.d)("generation"),
+       BK = (0, yV.d)("loading"),
+       jK = (0, yV.d)("lend"),
+       TK = (0, yV.d)("givenUp"),
+       hK = (0, yV.d)("afterSave"),
+       RK = (0, yV.d)("opens"),
+       XK = (0, yV.d)("saveAskedAt"),
+       YK = (0, yV.d)("unload"),
+       gK = (0, yV.d)("dropModule"),
+       JK = (0, yV.d)("loadFailed"),
+       iK = (0, yV.d)("saveReadsBody"),
+       wK = (0, yV.d)("command"),
+ ... (3 more added lines; see GitHub link above)
```

#### 681. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6763` → after: `L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6763) · [Before (L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6763)

```diff
-         if ((0, lA.d)(this, kU)[kU]) return Tt.ad.ModuleTrap;
+         if ((0, oV.d)(this, dK)[dK]) return dN.ld.ModuleTrap;
```

#### 682. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6774-L6777` → after: `L6774-L6777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6774-L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6774-L6777) · [Before (L6774-L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6774-L6777)

```diff
-           if ((0, lA.d)(this, kU)[kU]) return Tt.ad.ModuleTrap;
-           const Lt = ht.TGt(),
-             At = this.deps.core.OGt();
-           if (Lt !== At) return (0, lA.d)(this, IU)[IU](new Error(`replay port version ${Lt}, the core's ${At}`), pt);
+           if ((0, oV.d)(this, dK)[dK]) return dN.ld.ModuleTrap;
+           const tN = eN.NHN(),
+             VN = this.deps.core.nHN();
+           if (tN !== VN) return (0, oV.d)(this, JK)[JK](new Error(`replay port version ${tN}, the core's ${VN}`), nN);
```

#### 683. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6783-L6784` → after: `L6783-L6784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6783-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6783-L6784) · [Before (L6783-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6783-L6784)

```diff
-               (0, lA.d)(this, GU)[GU] = new tt.uet, (0, lA.d)(this, eU)[eU] = tt.Fet()
-             }))) return Tt.ad.ModuleTrap
+               (0, oV.d)(this, fK)[fK] = new NN.HFN, (0, oV.d)(this, rK)[rK] = NN.FFN()
+             }))) return dN.ld.ModuleTrap
```

#### 684. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6791` → after: `L6791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6791) · [Before (L6791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6791)

```diff
-         })) ? Lt ? "opening" : Tt.ad.TooLarge : Tt.ad.ModuleTrap
+         })) ? tN ? "opening" : dN.ld.TooLarge : dN.ld.ModuleTrap
```

#### 685. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6799` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6799) · [Before (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6799)

```diff
-         } = this.deps, Rt = Lt.kGt(tt);
+         } = this.deps, ON = tN.qKN(NN);
```

#### 686. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6804` → after: `L6804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6804) · [Before (L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6804)

```diff
-           bt = pt.step(At, Rt - At), Ut = pt.Det()
+           uN = nN.step(VN, ON - VN), KN = nN.OFN()
```

#### 687. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6808` → after: `L6808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6808) · [Before (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6808)

```diff
-         const Gt = Lt.LGt(1, bt);
+         const HN = tN.xKN(1, uN);
```

#### 688. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6814` → after: `L6814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6814) · [Before (L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6814)

```diff
-           return (0, lA.d)(this, QU)[QU] ? (0, lA.d)(this, fU)[fU] = "drop" : (0, lA.d)(this, oU)[oU](), void Lt.eGt(Tt.ad.Port)
+           return (0, oV.d)(this, iK)[iK] ? (0, oV.d)(this, hK)[hK] = "drop" : (0, oV.d)(this, gK)[gK](), void tN.zKN(dN.ld.Port)
```

#### 689. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6836` → after: `L6836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6836) · [Before (L6836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6836)

```diff
-           ht.Zet(tt, pt)
+           eN.fFN(NN, nN)
```

#### 690. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6841` → after: `L6841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6841) · [Before (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6841)

```diff
-           ht.xet(tt[0], tt[1], tt[2], pt[0], pt[1], pt[2])
+           eN.rFN(NN[0], NN[1], NN[2], nN[0], nN[1], nN[2])
```

#### 691. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6846` → after: `L6846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6846) · [Before (L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6846)

```diff
-           ht.Het(tt, pt)
+           eN.dFN(NN, nN)
```

#### 692. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6851` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6851) · [Before (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6851)

```diff
-           ht.Vet(tt, pt)
+           eN.LFN(NN, nN)
```

#### 693. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6856` → after: `L6856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6856) · [Before (L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6856)

```diff
-           ht.cet(tt, pt)
+           eN.BFN(NN, nN)
```

#### 694. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6870` → after: `L6870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6870) · [Before (L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6870)

```diff
-             pt = tt.save(), 0 !== pt && (ht = new Uint8Array(Lt.buffer, tt.zet(), tt.aet()).slice())
+             nN = NN.save(), 0 !== nN && (eN = new Uint8Array(tN.buffer, NN.jFN(), NN.TFN()).slice())
```

#### 695. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6880-L6881` → after: `L6880-L6881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6880-L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6880-L6881) · [Before (L6880-L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6880-L6881)

```diff
-               const At = Lt.Eet();
-               0 !== At && tt >= 0 && pt >= 0 && tt + pt <= At && (ht = new Uint8Array(Rt.buffer, Lt.tkt() + tt, pt))
+               const VN = tN.hFN();
+               0 !== VN && NN >= 0 && nN >= 0 && NN + nN <= VN && (eN = new Uint8Array(ON.buffer, tN.RFN() + NN, nN))
```

#### 696. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6887` → after: `L6887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6887) · [Before (L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6887)

```diff
-               tt.pkt()
+               NN.XFN()
```

#### 697. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6900` → after: `L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6900) · [Before (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6900)

```diff
-           pt.hkt(tt)
+           nN.YFN(NN)
```

#### 698. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6905` → after: `L6905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6905) · [Before (L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6905)

```diff
-           pt.Lkt(tt)
+           nN.gFN(NN)
```

#### 699. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6932` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6932) · [Before (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6932)

```diff
-       }) ? "reloading" : Tt.ad.ModuleLoad
+       }) ? "reloading" : dN.ld.ModuleLoad
```

#### 700. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6962` → after: `L6962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6962) · [Before (L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6962)

```diff
-       (0, lA.d)(this, kU)[kU] = !0, (0, lA.d)(this, GU)[GU] = null, (0, lA.d)(this, eU)[eU] = null, (0, lA.d)(this, UU)[UU] = null, this.deps.crash(this.deps.markTrapped(tt)), this.deps.core.eGt(Tt.ad.ModuleTrap)
+       (0, oV.d)(this, dK)[dK] = !0, (0, oV.d)(this, fK)[fK] = null, (0, oV.d)(this, rK)[rK] = null, (0, oV.d)(this, FK)[FK] = null, this.deps.crash(this.deps.markTrapped(NN)), this.deps.core.zKN(dN.ld.ModuleTrap)
```

#### 701. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6964-L6965` → after: `L6964-L6965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6964-L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6964-L6965) · [Before (L6964-L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6964-L6965)

```diff
-     var gU = ht(8835),
-       FU = ht(45686);
+     var IK = eN(8934),
+       SK = eN(45599);
```

#### 702. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6976` → after: `L6976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6976) · [Before (L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6976)

```diff
-         case Tt.md.FlyingText: {
+         case dN.td.FlyingText: {
```

#### 703. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6981` → after: `L6981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6981) · [Before (L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6981)

```diff
-             return void console.warn(`${nU} a replay's flying text isn't JSON`, et)
+             return void console.warn(`${kK} a replay's flying text isn't JSON`, FN)
```

#### 704. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6983` → after: `L6983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6983) · [Before (L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6983)

```diff
-           bt.m.bm("forceFlyingMiddleMessage", {
+           uN.k.dr("forceFlyingMiddleMessage", {
```

#### 705. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6985` → after: `L6985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6985) · [Before (L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6985)

```diff
-             XA: tt.XA,
+             pV: NN.pV,
```

#### 706. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6987` → after: `L6987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6987) · [Before (L6987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6987)

```diff
-             sA: tt.sA
+             vV: NN.vV
```

#### 707. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6991-L6992` → after: `L6991-L6992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6991-L6992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6991-L6992) · [Before (L6991-L6992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6991-L6992)

```diff
-         case Tt.md.PlayerKilled:
-           (0, FU.f)({
+         case dN.td.PlayerKilled:
+           (0, SK.d)({
```

#### 708. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6995` → after: `L6995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6995) · [Before (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6995)

```diff
-               deadEId: null !== (pt = ZU(tt.dead)) && void 0 !== pt ? pt : "",
+               deadEId: null !== (nN = QK(NN.dead)) && void 0 !== nN ? nN : "",
```

#### 709. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6997` → after: `L6997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6997) · [Before (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6997)

```diff
-               withItem: null !== (ht = tt.withItem) && void 0 !== ht ? ht : "",
+               withItem: null !== (eN = NN.withItem) && void 0 !== eN ? eN : "",
```

#### 710. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7002-L7003` → after: `L7002-L7003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7002-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7002-L7003) · [Before (L7002-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7002-L7003)

```diff
-         case Tt.md.Killfeed:
-           (0, FU.f)({
+         case dN.td.Killfeed:
+           (0, SK.d)({
```

#### 711. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7008-L7009` → after: `L7008-L7009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7008-L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7008-L7009) · [Before (L7008-L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7008-L7009)

```diff
-                 name: null !== (Lt = tt.killerName) && void 0 !== Lt ? Lt : void 0,
-                 colour: null !== (Rt = tt.killerColour) && void 0 !== Rt ? Rt : void 0
+                 name: null !== (tN = NN.killerName) && void 0 !== tN ? tN : void 0,
+                 colour: null !== (ON = NN.killerColour) && void 0 !== ON ? ON : void 0
```

#### 712. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7013-L7014` → after: `L7013-L7014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7013-L7014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7013-L7014) · [Before (L7013-L7014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7013-L7014)

```diff
-                 name: null !== (At = tt.victimName) && void 0 !== At ? At : void 0,
-                 colour: null !== (Ut = tt.victimColour) && void 0 !== Ut ? Ut : void 0
+                 name: null !== (VN = NN.victimName) && void 0 !== VN ? VN : void 0,
+                 colour: null !== (KN = NN.victimColour) && void 0 !== KN ? KN : void 0
```

#### 713. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7016` → after: `L7016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7016) · [Before (L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7016)

```diff
-               withItem: null !== (Gt = tt.withItem) && void 0 !== Gt ? Gt : ""
+               withItem: null !== (HN = NN.withItem) && void 0 !== HN ? HN : ""
```

#### 714. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7026` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7026) · [Before (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7026)

```diff
-       return Number.isInteger(pt) && pt > LA && pt <= 2147483647 ? pt : null
+       return Number.isInteger(nN) && nN > VV && nN <= 2147483647 ? nN : null
```

#### 715. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7038` → after: `L7038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7038) · [Before (L7038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7038)

```diff
-       const pt = (0, OA.m)(rL.wc.PlayerKilled, (pt => {
+       const nN = (0, jV.l)(jt.uc.PlayerKilled, (nN => {
```

#### 716. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7040-L7041` → after: `L7040-L7041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7040-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7040-L7041) · [Before (L7040-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7040-L7041)

```diff
-           const Rt = (0, TA.j)(pt);
-           if (!(0, TA.e)(Rt)) return;
+           const ON = (0, BV.g)(nN);
+           if (!(0, BV.c)(ON)) return;
```

#### 717. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7048` → after: `L7048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7048) · [Before (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7048)

```diff
-           tt.recordPlayerKilled(null !== (ht = wU(At)) && void 0 !== ht ? ht : LA, null !== (Lt = wU(bt)) && void 0 !== Lt ? Lt : LA, "number" === typeof Gt ? Gt : 0, "string" === typeof Ut ? Ut : "")
+           NN.recordPlayerKilled(null !== (eN = aK(VN)) && void 0 !== eN ? eN : VV, null !== (tN = aK(uN)) && void 0 !== tN ? tN : VV, "number" === typeof HN ? HN : 0, "string" === typeof KN ? KN : "")
```

#### 718. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7050-L7052` → after: `L7050-L7052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7050-L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7050-L7052) · [Before (L7050-L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7050-L7052)

```diff
-         ht = (0, OA.m)(rL.wc.CustomKillfeed, (pt => {
-           const ht = (0, TA.j)(pt);
-           if (!(0, TA.e)(ht) || !(0, TA.e)(ht.killer) || !(0, TA.e)(ht.victim)) return;
+         eN = (0, jV.l)(jt.uc.CustomKillfeed, (nN => {
+           const eN = (0, BV.g)(nN);
+           if (!(0, BV.c)(eN) || !(0, BV.c)(eN.killer) || !(0, BV.c)(eN.victim)) return;
```

#### 719. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7058` → after: `L7058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7058) · [Before (L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7058)

```diff
-           tt.recordKillfeed(xU(Lt), xU(Rt), "string" === typeof At ? At : null)
+           NN.recordKillfeed(PK(tN), PK(ON), "string" === typeof VN ? VN : null)
```

#### 720. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7071` → after: `L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7071) · [Before (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7071)

```diff
-         } = Lt.b.get("clientEscMenuOptions"), At = `${ht}:${Rt}`;
+         } = tN.d.get("clientEscMenuOptions"), VN = `${eN}:${ON}`;
```

#### 721. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7074` → after: `L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7074) · [Before (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7074)

```diff
-       return ht(), (0, bt.o)("appManagerUpdated|clientEscMenuOptions", ht)
+       return eN(), (0, uN.l)("appManagerUpdated|clientEscMenuOptions", eN)
```

#### 722. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7082` → after: `L7082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7082) · [Before (L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7082)

```diff
-         return tt.isStopped ? ht : pt(...arguments)
+         return NN.isStopped ? eN : nN(...arguments)
```

#### 723. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7086` → after: `L7086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7086) · [Before (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7086)

```diff
-       open: () => Promise.reject(new Error(cR.b.coreStopped.text)),
+       open: () => Promise.reject(new Error(WO.e.coreStopped.text)),
```

#### 724. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7094` → after: `L7094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7094) · [Before (L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7094)

```diff
-       return ht.e(86).then((() => ht(68431)))
+       return eN.e(86).then((() => eN(68542)))
```

#### 725. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7098` → after: `L7098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7098) · [Before (L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7098)

```diff
-       (0, cR.d)({
+       (0, WO.h)({
```

#### 726. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7110` → after: `L7110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7110) · [Before (L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7110)

```diff
-         } = tt, At = () => tt.memory().buffer, bt = () => pt.isStopped ? null : pt.rings.cmd, Ut = EU(pt, ((tt, pt) => Rt.LGt(tt, pt)), 0), Gt = () => Rt.OGt();
+         } = NN, VN = () => NN.memory().buffer, uN = () => nN.isStopped ? null : nN.rings.cmd, KN = AK(nN, ((NN, nN) => ON.xKN(NN, nN)), 0), HN = () => ON.nHN();
```

#### 727. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7114-L7118` → after: `L7114-L7118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7114-L7118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7114-L7118) · [Before (L7114-L7118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7114-L7118)

```diff
-             kGt: EU(pt, (tt => Rt.kGt(tt)), -1),
-             LGt: Ut,
-             OGt: Gt,
-             eGt: EU(pt, (tt => {
-               Rt.eGt(tt)
+             qKN: AK(nN, (NN => ON.qKN(NN)), -1),
+             xKN: KN,
+             nHN: HN,
+             zKN: AK(nN, (NN => {
+               ON.zKN(NN)
```

#### 728. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7122` → after: `L7122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7122) · [Before (L7122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7122)

```diff
-           load: async () => (et = await ht.e(87).then((() => ht(68447))), et.loadReplayModule()),
+           load: async () => (FN = await eN.e(87).then((() => eN(68557))), FN.loadReplayModule()),
```

#### 729. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7136-L7139` → after: `L7136-L7139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7136-L7139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7136-L7139) · [Before (L7136-L7139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7136-L7139)

```diff
-             RGt: EU(pt, (tt => Rt.RGt(tt)), 0),
-             AGt: EU(pt, (tt => Rt.AGt(tt)), 0),
-             LGt: Ut,
-             OGt: Gt
+             aKN: AK(nN, (NN => ON.aKN(NN)), 0),
+             PKN: AK(nN, (NN => ON.PKN(NN)), 0),
+             xKN: KN,
+             nHN: HN
```

#### 730. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7149` → after: `L7149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7149) · [Before (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7149)

```diff
-               console.warn(`${NU} the recorder module didn't prefetch, so a save loads it:`, tt)
+               console.warn(`${xK} the recorder module didn't prefetch, so a save loads it:`, NN)
```

#### 731. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7159` → after: `L7159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7159) · [Before (L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7159)

```diff
-             return null !== (tt = null === (pt = kt) || void 0 === pt ? void 0 : pt.recorderMemoryBytes()) && void 0 !== tt ? tt : 0
+             return null !== (NN = null === (nN = fN) || void 0 === nN ? void 0 : nN.recorderMemoryBytes()) && void 0 !== NN ? NN : 0
```

#### 732. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7178-L7180` → after: `L7178-L7180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7178-L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7178-L7180) · [Before (L7178-L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7178-L7180)

```diff
-             jGt: EU(pt, (tt => Rt.jGt(tt)), 0),
-             UGt: EU(pt, (() => {
-               Rt.UGt()
+             jHN: AK(nN, (NN => ON.jHN(NN)), 0),
+             mKN: AK(nN, (() => {
+               ON.mKN()
```

#### 733. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7182-L7183` → after: `L7182-L7183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7182-L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7182-L7183) · [Before (L7182-L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7182-L7183)

```diff
-             ii: EU(pt, (() => Rt.ii()), 0),
-             mGt: EU(pt, (() => Rt.mGt()), 0)
+             dh: AK(nN, (() => ON.dh()), 0),
+             AKN: AK(nN, (() => ON.AKN()), 0)
```

#### 734. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7196` → after: `L7196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7196) · [Before (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7196)

```diff
-             console.warn(`${NU} the recorded game's replay hooks:`, tt)
+             console.warn(`${xK} the recorded game's replay hooks:`, NN)
```

#### 735. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7205` → after: `L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7205) · [Before (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7205)

```diff
-           notify: cR.d,
+           notify: WO.h,
```

#### 736. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7208` → after: `L7208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7208) · [Before (L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7208)

```diff
-             null === (tt = (0, aR.h)()) || void 0 === tt || tt.recorderChanged()
+             null === (NN = (0, qO.f)()) || void 0 === NN || NN.recorderChanged()
```

#### 737. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7212` → after: `L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7212) · [Before (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7212)

```diff
-             null === (tt = (0, aR.h)()) || void 0 === tt || tt.viewerChanged()
+             null === (NN = (0, qO.f)()) || void 0 === NN || NN.viewerChanged()
```

#### 738. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7217` → after: `L7217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7217) · [Before (L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7217)

```diff
-               const Rt = rL.Ab[pt.key];
+               const ON = jt.vb[nN.key];
```

#### 739. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7219-L7220` → after: `L7219-L7220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7219-L7220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7219-L7220) · [Before (L7219-L7220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7219-L7220)

```diff
-               let At = null !== (ht = pt.value) && void 0 !== ht ? ht : JSON.parse(JSON.stringify(null !== (Lt = gU.e[Rt]) && void 0 !== Lt ? Lt : null));
-               if (null !== pt.value && pt.key < rL.dc.Environment && "string" === typeof At) try {
+               let VN = null !== (eN = nN.value) && void 0 !== eN ? eN : JSON.parse(JSON.stringify(null !== (tN = IK.c[ON]) && void 0 !== tN ? tN : null));
+               if (null !== nN.value && nN.key < jt.Wb.Environment && "string" === typeof VN) try {
```

#### 740. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7223` → after: `L7223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7223) · [Before (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7223)

```diff
-                 return void console.warn(`${nU} a replay's ${Rt} isn't JSON`, bt)
+                 return void console.warn(`${kK} a replay's ${ON} isn't JSON`, uN)
```

#### 741. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7232` → after: `L7232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7232) · [Before (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7232)

```diff
-             this.entityHooks.opened((0, jt.gc)(pt)), tt.replayShaderPack(pt)
+             this.entityHooks.opened((0, GN.sc)(nN)), NN.replayShaderPack(nN)
```

#### 742. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7236` → after: `L7236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7236) · [Before (L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7236)

```diff
-             return null !== (tt = null === (ht = pt.lastHeader) || void 0 === ht ? void 0 : ht.renderPending) && void 0 !== tt ? tt : 0
+             return null !== (NN = null === (eN = nN.lastHeader) || void 0 === eN ? void 0 : eN.renderPending) && void 0 !== NN ? NN : 0
```

#### 743. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7238` → after: `L7238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7238) · [Before (L7238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7238)

```diff
-           viewerOpen: zR.b,
+           viewerOpen: zO.c,
```

#### 744. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7240` → after: `L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7240) · [Before (L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7240)

```diff
-             (0, HR.i)(tt)
+             (0, EO.j)(NN)
```

#### 745. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7242` → after: `L7242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7242) · [Before (L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7242)

```diff
-           canDownload: HR.f
+           canDownload: EO.h
```

#### 746. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7244` → after: `L7244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7244) · [Before (L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7244)

```diff
-         this.runtime = Tt, Lt.replay = Tt.sink, (0, aR.s)(Tt);
+         this.runtime = dN, tN.replay = dN.sink, (0, qO.l)(dN);
```

#### 747. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7253-L7254` → after: `L7253-L7254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7253-L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7253-L7254) · [Before (L7253-L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7253-L7254)

```diff
-         this.freecam = Ot, (0, aR.q)(Ot), this.recordedOptions = function(tt, pt) {
-           const ht = rL.Ab,
+         this.freecam = LN, (0, qO.k)(LN), this.recordedOptions = function(NN, nN) {
+           const eN = jt.vb,
```

#### 748. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7266` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7266) · [Before (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7266)

```diff
-         }(Tt.recorder, tt.options), this.stops = [(0, DL.o)((tt => {
+         }(dN.recorder, NN.options), this.stops = [(0, Zt.j)((NN => {
```

#### 749. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7273` → after: `L7273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7273) · [Before (L7273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7273)

```diff
-         })), (0, DL.B)(((tt, pt) => {
+         })), (0, Zt.w)(((NN, nN) => {
```

#### 750. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7286` → after: `L7286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7286) · [Before (L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7286)

```diff
-         }, HU(Tt.recorder), (0, rA.f)((tt => {
+         }, EK(dN.recorder), (0, TV.i)((NN => {
```

#### 751. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7292` → after: `L7292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7292) · [Before (L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7292)

```diff
-           ht && (null === (Lt = (0, aR.h)()) || void 0 === Lt || Lt.keyDown(pt))
+           eN && (null === (tN = (0, qO.f)()) || void 0 === tN || tN.keyDown(nN))
```

#### 752. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7296` → after: `L7296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7296) · [Before (L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7296)

```diff
-           return !0 === (null === tt || void 0 === tt ? void 0 : tt.isOpen) ? tt : null
+           return !0 === (null === NN || void 0 === NN ? void 0 : NN.isOpen) ? NN : null
```

#### 753. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7298` → after: `L7298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7298) · [Before (L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7298)

```diff
-         (0, VR.d)({
+         (0, mO.f)({
```

#### 754. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7302` → after: `L7302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7302) · [Before (L7302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7302)

```diff
-             return null !== (tt = null === (pt = rt()) || void 0 === pt ? void 0 : pt.id) && void 0 !== tt ? tt : null
+             return null !== (NN = null === (nN = BN()) || void 0 === nN ? void 0 : nN.id) && void 0 !== NN ? NN : null
```

#### 755. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7307` → after: `L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7307) · [Before (L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7307)

```diff
-             return null !== (tt = null === (pt = rt()) || void 0 === pt ? void 0 : pt.saveRefusal) && void 0 !== tt ? tt : null
+             return null !== (NN = null === (nN = BN()) || void 0 === nN ? void 0 : nN.saveRefusal) && void 0 !== NN ? NN : null
```

#### 756. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7311` → after: `L7311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7311) · [Before (L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7311)

```diff
-             return null !== (tt = null === (pt = rt()) || void 0 === pt ? void 0 : pt.save()) && void 0 !== tt ? tt : Promise.resolve(null)
+             return null !== (NN = null === (nN = BN()) || void 0 === nN ? void 0 : nN.save()) && void 0 !== NN ? NN : Promise.resolve(null)
```

#### 757. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7315` → after: `L7315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7315) · [Before (L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7315)

```diff
-             return null !== (tt = null === (pt = Tt.currentViewer) || void 0 === pt ? void 0 : pt.fileHandle) && void 0 !== tt ? tt : null
+             return null !== (NN = null === (nN = dN.currentViewer) || void 0 === nN ? void 0 : nN.fileHandle) && void 0 !== NN ? NN : null
```

#### 758. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7325` → after: `L7325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7325) · [Before (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7325)

```diff
-           if (tt.phase === Tt.D.Activated) {
+           if (NN.phase === dN.B.Activated) {
```

#### 759. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7329` → after: `L7329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7329) · [Before (L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7329)

```diff
-               lobbyType: (0, lt.w)(pt.lobbyName),
+               lobbyType: (0, sN.s)(nN.lobbyName),
```

#### 760. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7333` → after: `L7333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7333) · [Before (L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7333)

```diff
-           } else tt.phase !== Tt.D.Left && tt.phase !== Tt.D.Closed || tt.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
+           } else NN.phase !== dN.B.Left && NN.phase !== dN.B.Closed || NN.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
```

#### 761. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7339` → after: `L7339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7339) · [Before (L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7339)

```diff
-           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, aR.m)() === this.runtime && (0, aR.s)(null), (0, aR.k)() === this.freecam && (0, aR.q)(null), (0, VR.d)(SU), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
+           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, qO.h)() === this.runtime && (0, qO.l)(null), (0, qO.g)() === this.freecam && (0, qO.k)(null), (0, mO.f)(NH), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
```

#### 762. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7346-L7347` → after: `L7346-L7347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7346-L7347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7346-L7347) · [Before (L7346-L7347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7346-L7347)

```diff
-         if (ht.isStopped) throw new Error(cR.b.coreStopped.text);
-         if (tt.byteLength > aU) throw new Error(cR.b.cantOpen.text);
+         if (eN.isStopped) throw new Error(WO.e.coreStopped.text);
+         if (NN.byteLength > qK) throw new Error(WO.e.cantOpen.text);
```

#### 763. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7355` → after: `L7355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7355) · [Before (L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7355)

```diff
-           throw console.warn(`${NU} the replay viewer didn't load`, Rt), new Error(cR.b.viewerLoadFailed.text)
+           throw console.warn(`${xK} the replay viewer didn't load`, ON), new Error(WO.e.viewerLoadFailed.text)
```

#### 764. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7357` → after: `L7357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7357) · [Before (L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7357)

```diff
-         if (ht.isStopped) throw new Error(cR.b.coreStopped.text);
+         if (eN.isStopped) throw new Error(WO.e.coreStopped.text);
```

#### 765. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7361-L7365` → after: `L7361-L7365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7361-L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7361-L7365) · [Before (L7361-L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7361-L7365)

```diff
-     var hG = ht(39801),
-       LG = ht(39902),
-       RG = ht(45626),
-       AG = ht(45653),
-       bG = ht(3050);
+     var OH = eN(39772),
+       VH = eN(39880),
+       uH = eN(45532),
+       KH = eN(45567),
+       HH = eN(3145);
```

#### 766. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7369` → after: `L7369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7369) · [Before (L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7369)

```diff
-         this.host = tt, this.sets = new Map, this.table = [], this.generation = 0, this.Wr = !1
+         this.host = NN, this.sets = new Map, this.table = [], this.generation = 0, this.SB = !1
```

#### 767. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7373` → after: `L7373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7373) · [Before (L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7373)

```diff
-           if (tt.byteLength !== Tt.rd) return null;
+           if (NN.byteLength !== dN.Bd) return null;
```

#### 768. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7380` → after: `L7380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7380) · [Before (L7380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7380)

```diff
-         pt && !this.Wr && (pt.release !== Tt.ud && this.release(pt.release), pt.want !== Tt.ud && this.want(pt.want))
+         nN && !this.SB && (nN.release !== dN.Ed && this.release(nN.release), nN.want !== dN.Ed && this.want(nN.want))
```

#### 769. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7383` → after: `L7383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7383) · [Before (L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7383)

```diff
-         if (!this.Wr) {
+         if (!this.SB) {
```

#### 770. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7389-L7390` → after: `L7389-L7390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7389-L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7389-L7390) · [Before (L7389-L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7389-L7390)

```diff
-         if (this.Wr) return;
-         this.Wr = !0, this.generation++, this.table = [];
+         if (this.SB) return;
+         this.SB = !0, this.generation++, this.table = [];
```

#### 771. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7396` → after: `L7396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7396) · [Before (L7396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7396)

```diff
-             this.host.rUt(tt)
+             this.host.eKN(NN)
```

#### 772. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7413` → after: `L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7413) · [Before (L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7413)

```diff
-         if (!ht || 1 !== ht.urls.length && ht.urls.length !== rL.qc.CubeFaces) return this.host.sendReady(mG(tt)), void this.host.onLoadFailed(tt, "", new Error(`no image set ${tt}`));
+         if (!eN || 1 !== eN.urls.length && eN.urls.length !== jt.pc.CubeFaces) return this.host.sendReady(LH(NN)), void this.host.onLoadFailed(NN, "", new Error(`no image set ${NN}`));
```

#### 773. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7431` → after: `L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7431) · [Before (L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7431)

```diff
-           if (!Gt || !ht.wanted) return this.Wr ? void this.releaseAfterDispose(Ut.map(eG)) : (this.releaseAll(Ut.map(eG)), void(Gt && this.sets.delete(tt)));
+           if (!HN || !eN.wanted) return this.SB ? void this.releaseAfterDispose(KN.map(rH)) : (this.releaseAll(KN.map(rH)), void(HN && this.sets.delete(NN)));
```

#### 774. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7438` → after: `L7438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7438) · [Before (L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7438)

```diff
-         const [Rt] = Lt, At = [Rt.width, Rt.height], bt = Lt.every((tt => tt.width === At[0] && tt.height === At[1])), Ut = pt.urls.length === rL.qc.CubeFaces;
+         const [ON] = tN, VN = [ON.width, ON.height], uN = tN.every((NN => NN.width === VN[0] && NN.height === VN[1])), KN = nN.urls.length === jt.pc.CubeFaces;
```

#### 775. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7441-L7442` → after: `L7441-L7442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7441-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7441-L7442) · [Before (L7441-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7441-L7442)

```diff
-           const ht = Lt.map((tt => `${tt.width}x${tt.height}`));
-           return void this.host.onLoadFailed(tt, pt.urls[0], new Error(`set ${tt}'s images can't make its texture: ${ht.join(", ")}`))
+           const eN = tN.map((NN => `${NN.width}x${NN.height}`));
+           return void this.host.onLoadFailed(NN, nN.urls[0], new Error(`set ${NN}'s images can't make its texture: ${eN.join(", ")}`))
```

#### 776. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7458` → after: `L7458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7458) · [Before (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7458)

```diff
-         for (const pt of tt) this.host.rUt(pt)
+         for (const nN of NN) this.host.eKN(nN)
```

#### 777. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7462` → after: `L7462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7462) · [Before (L7462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7462)

```diff
-           this.host.rUt(pt)
+           this.host.eKN(nN)
```

#### 778. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7472` → after: `L7472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7472) · [Before (L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7472)

```diff
-       const Lt = new Uint8Array(rL.qc.SkyImagesReadyBytes),
+       const tN = new Uint8Array(jt.pc.SkyImagesReadyBytes),
```

#### 779. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7474` → after: `L7474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7474) · [Before (L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7474)

```diff
-       return Rt.setUint16(0, tt, !0), Rt.setUint16(2, pt.length, !0), Rt.setUint16(4, ht[0], !0), Rt.setUint16(6, ht[1], !0), pt.slice(0, rL.qc.CubeFaces).forEach(((tt, pt) => {
+       return ON.setUint16(0, NN, !0), ON.setUint16(2, nN.length, !0), ON.setUint16(4, eN[0], !0), ON.setUint16(6, eN[1], !0), nN.slice(0, jt.pc.CubeFaces).forEach(((NN, nN) => {
```

#### 780. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7480` → after: `L7480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7480) · [Before (L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7480)

```diff
-       const pt = new Uint8Array(rL.qc.SkyImagesReadyBytes),
+       const nN = new Uint8Array(jt.pc.SkyImagesReadyBytes),
```

#### 781. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7482` → after: `L7482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7482) · [Before (L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7482)

```diff
-       return ht.setUint16(0, tt, !0), ht.setUint16(2, rL.qc.Failed, !0), pt
+       return eN.setUint16(0, NN, !0), eN.setUint16(2, jt.pc.Failed, !0), nN
```

#### 782. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7488` → after: `L7488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7488) · [Before (L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7488)

```diff
-         ht = await (0, bG.J)(tt)
+         eN = await (0, HH.L)(NN)
```

#### 783. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7490` → after: `L7490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7490) · [Before (L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7490)

```diff
-         throw new RG.e("fetch", tt, {
+         throw new uH.c("fetch", NN, {
```

#### 784. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7523` → after: `L7523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7523) · [Before (L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7523)

```diff
-         throw new RG.e("decode", tt, {
+         throw new uH.c("decode", NN, {
```

#### 785. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7528` → after: `L7528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7528) · [Before (L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7528)

```diff
-         id: (0, RG.u)(Rt),
+         id: (0, uH.n)(ON),
```

#### 786. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7533-L7535` → after: `L7533-L7535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7533-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7533-L7535) · [Before (L7533-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7533-L7535)

```diff
-     var rG = ht(2707),
-       fG = ht(37101),
-       KG = ht(43593);
+     var TH = eN(2788),
+       hH = eN(37122),
+       RH = eN(43589);
```

#### 787. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7546` → after: `L7546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7546) · [Before (L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7546)

```diff
-               kind: rL.qc.KindCustom,
+               kind: jt.pc.KindCustom,
```

#### 788. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7552` → after: `L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7552) · [Before (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7552)

```diff
-               urls: (0, KG.e)(Rt),
+               urls: (0, RH.g)(ON),
```

#### 789. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7557` → after: `L7557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7557) · [Before (L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7557)

```diff
-             kind: rL.qc.KindEarth,
+             kind: jt.pc.KindEarth,
```

#### 790. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7564` → after: `L7564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7564) · [Before (L7564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7564)

```diff
-         Lt(ht, null !== (Rt = IG(tt[pt])) && void 0 !== Rt ? Rt : fG.n[pt])
+         tN(eN, null !== (ON = JH(NN[nN])) && void 0 !== ON ? ON : hH.q[nN])
```

#### 791. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7575` → after: `L7575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7575) · [Before (L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7575)

```diff
-         pt.length > 255 ? Ut.push(`Ignoring texture pack skybox ${Ot}, whose name is over 255 bytes`) : bt.length === rL.qc.MaxAdded ? Ut.push(`Ignoring texture pack skybox ${Ot}, past the ${rL.qc.MaxAdded} skies a pack can add`) : (bt.push(pt), Lt(rL.qc.AddedId, tt))
+         nN.length > 255 ? KN.push(`Ignoring texture pack skybox ${LN}, whose name is over 255 bytes`) : uN.length === jt.pc.MaxAdded ? KN.push(`Ignoring texture pack skybox ${LN}, past the ${jt.pc.MaxAdded} skies a pack can add`) : (uN.push(nN), tN(jt.pc.AddedId, NN))
```

#### 792. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7579` → after: `L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7579) · [Before (L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7579)

```diff
-         urls: fG.h.map((tt => fG.k + tt)),
+         urls: hH.h.map((NN => hH.l + NN)),
```

#### 793. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7582` → after: `L7582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7582) · [Before (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7582)

```diff
-         urls: [fG.l],
+         urls: [hH.n],
```

#### 794. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7585` → after: `L7585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7585) · [Before (L7585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7585)

```diff
-         urls: [fG.d],
+         urls: [hH.e],
```

#### 795. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7588` → after: `L7588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7588) · [Before (L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7588)

```diff
-       const et = rL.qc.SkyTableHeaderBytes + ht.length * rL.qc.SkyTableEntryBytes,
+       const FN = jt.pc.SkyTableHeaderBytes + eN.length * jt.pc.SkyTableEntryBytes,
```

#### 796. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7592` → after: `L7592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7592) · [Before (L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7592)

```diff
-         const ht = rL.qc.SkyTableHeaderBytes + pt * rL.qc.SkyTableEntryBytes;
+         const eN = jt.pc.SkyTableHeaderBytes + nN * jt.pc.SkyTableEntryBytes;
```

#### 797. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7612` → after: `L7612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7612) · [Before (L7612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7612)

```diff
-             "number" === typeof Gt && Number.isFinite(Gt) && (pt.setFloat32(ht + rL.w.CameraOffsetAt + 4 * At, Gt, !0), Rt |= Ut)
+             "number" === typeof HN && Number.isFinite(HN) && (nN.setFloat32(eN + jt.t.CameraOffsetAt + 4 * VN, HN, !0), ON |= KN)
```

#### 798. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7618` → after: `L7618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7618) · [Before (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7618)

```diff
-           pt.setUint32(ht + rL.w.PresentAt, Rt, !0), pt.setUint8(ht + rL.w.FlagsAt, At)
+           nN.setUint32(eN + jt.t.PresentAt, ON, !0), nN.setUint8(eN + jt.t.FlagsAt, VN)
```

#### 799. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7637` → after: `L7637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7637) · [Before (L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7637)

```diff
-       })) ? tt : null
+       })) ? NN : null
```

#### 800. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7640-L7647` → after: `L7640-L7647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7640-L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7640-L7647) · [Before (L7640-L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7640-L7647)

```diff
-         ["inclination", rL.w.Inclination],
-         ["turbidity", rL.w.Turbidity],
-         ["luminance", rL.w.Luminance],
-         ["rayleigh", rL.w.Rayleigh],
-         ["mieCoefficient", rL.w.MieCoefficient],
-         ["mieDirectionalG", rL.w.MieDirectionalG],
-         ["LO", rL.w.Distance],
-         ["azimuth", rL.w.Azimuth]
+         ["inclination", jt.t.Inclination],
+         ["turbidity", jt.t.Turbidity],
+         ["luminance", jt.t.Luminance],
+         ["rayleigh", jt.t.Rayleigh],
+         ["mieCoefficient", jt.t.MieCoefficient],
+         ["mieDirectionalG", jt.t.MieDirectionalG],
+         ["fL", jt.t.Distance],
+         ["azimuth", jt.t.Azimuth]
```

#### 801. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7650-L7652` → after: `L7650-L7652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7650-L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7650-L7652) · [Before (L7650-L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7650-L7652)

```diff
-         ["sunPosition", rL.w.SunPosition, rL.w.SunPositionAt],
-         ["up", rL.w.Up, rL.w.UpAt],
-         ["vertexTint", rL.w.VertexTint, rL.w.VertexTintAt]
+         ["sunPosition", jt.t.SunPosition, jt.t.SunPositionAt],
+         ["up", jt.t.Up, jt.t.UpAt],
+         ["vertexTint", jt.t.VertexTint, jt.t.VertexTintAt]
```

#### 802. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7655-L7657` → after: `L7655-L7657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7655-L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7655-L7657) · [Before (L7655-L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7655-L7657)

```diff
-         ["xCameraOffset", rL.w.CameraOffsetX],
-         ["yCameraOffset", rL.w.CameraOffsetY],
-         ["zCameraOffset", rL.w.CameraOffsetZ]
+         ["xCameraOffset", jt.t.CameraOffsetX],
+         ["yCameraOffset", jt.t.CameraOffsetY],
+         ["zCameraOffset", jt.t.CameraOffsetZ]
```

#### 803. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7660-L7662` → after: `L7660-L7662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7660-L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7660-L7662) · [Before (L7660-L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7660-L7662)

```diff
-         ["useSunPosition", rL.w.UseSunPosition],
-         ["dithering", rL.w.Dithering],
-         ["infiniteDistance", rL.w.InfiniteDistance]
+         ["useSunPosition", jt.t.UseSunPosition],
+         ["dithering", jt.t.Dithering],
+         ["infiniteDistance", jt.t.InfiniteDistance]
```

#### 804. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7692` → after: `L7692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7692) · [Before (L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7692)

```diff
-                       return "string" !== typeof tt ? null : null !== (pt = null === (ht = lG.exec(tt)) || void 0 === ht || null === (Lt = ht.groups) || void 0 === Lt ? void 0 : Lt.base64) && void 0 !== pt ? pt : null
+                       return "string" !== typeof NN ? null : null !== (nN = null === (eN = oH.exec(NN)) || void 0 === eN || null === (tN = eN.groups) || void 0 === tN ? void 0 : tN.base64) && void 0 !== nN ? nN : null
```

#### 805. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7696` → after: `L7696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7696) · [Before (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7696)

```diff
-                 }(Lt) || (ht(`Ignoring texture pack skybox ${pt}, whose faces are not all data URLs`, null), !1)
+                 }(tN) || (eN(`Ignoring texture pack skybox ${nN}, whose faces are not all data URLs`, null), !1)
```

#### 806. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7709` → after: `L7709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7709) · [Before (L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7709)

```diff
-         this.host = tt, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Wr = !1, this.wait = null !== (pt = tt.wait) && void 0 !== pt ? pt : (tt, pt) => {
+         this.host = NN, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.SB = !1, this.wait = null !== (nN = NN.wait) && void 0 !== nN ? nN : (NN, nN) => {
```

#### 807. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7712-L7713` → after: `L7712-L7713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7712-L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7712-L7713) · [Before (L7712-L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7712-L7713)

```diff
-           loadImage: null !== (ht = tt.loadImage) && void 0 !== ht ? ht : OG,
-           rUt: null !== (Lt = tt.rUt) && void 0 !== Lt ? Lt : RG.w,
+           loadImage: null !== (eN = NN.loadImage) && void 0 !== eN ? eN : jH,
+           eKN: null !== (tN = NN.eKN) && void 0 !== tN ? tN : uH.t,
```

#### 808. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7716` → after: `L7716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7716) · [Before (L7716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7716)

```diff
-               kind: rL.qc.SkyImagesReady,
+               kind: jt.pc.SkyImagesReady,
```

#### 809. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7721` → after: `L7721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7721) · [Before (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7721)

```diff
-             tt.warn(`sky image set ${pt} (${ht}) didn't load: the last sky stays`, Lt)
+             NN.warn(`sky image set ${nN} (${eN}) didn't load: the last sky stays`, tN)
```

#### 810. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7730` → after: `L7730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7730) · [Before (L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7730)

```diff
-           this.write(null !== tt && void 0 !== tt ? tt : {})
+           this.write(null !== NN && void 0 !== NN ? NN : {})
```

#### 811. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7743` → after: `L7743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7743) · [Before (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7743)

```diff
-         this.Wr = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
+         this.SB = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
```

#### 812. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7746` → after: `L7746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7746) · [Before (L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7746)

```diff
-         if (this.Wr) return;
+         if (this.SB) return;
```

#### 813. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7754-L7755` → after: `L7754-L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7754-L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7754-L7755) · [Before (L7754-L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7754-L7755)

```diff
-           this.written = pt, this.loader.reset(pt.sets), this.queue = this.queue.filter((tt => tt.kind !== rL.qc.SkyImagesReady)), this.queue.push({
-             kind: rL.qc.SkyTable,
+           this.written = nN, this.loader.reset(nN.sets), this.queue = this.queue.filter((NN => NN.kind !== jt.pc.SkyImagesReady)), this.queue.push({
+             kind: jt.pc.SkyTable,
```

#### 814. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7762-L7780` → after: `L7762-L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7762-L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7762-L7780) · [Before (L7762-L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7762-L7780)

```diff
-     var XG = ht(3632),
-       sG = ht(3623),
-       dG = ht(925),
-       WG = ht(850),
-       uG = ht(5233),
-       PG = ht(5245),
-       gG = ht(893),
-       FG = ht(900),
-       nG = ht(5328),
-       vG = ht(5362),
-       ZG = ht(5376),
-       yG = ht(5464),
-       NG = ht(764),
-       wG = ht(5461),
-       xG = ht(5453),
-       HG = ht(983),
- ... (3 more removed lines; see GitHub link above)
+     var yH = eN(3704),
+       CH = eN(3702),
+       MH = eN(949),
+       DH = eN(878),
+       pH = eN(5314),
+       vH = eN(5326),
+       IH = eN(914),
+       SH = eN(921),
+       kH = eN(5419),
+       UH = eN(5438),
+       QH = eN(5448),
+       lH = eN(5538),
+       xH = eN(787),
+       aH = eN(5533),
+       PH = eN(5531),
+       EH = eN(1010),
+ ... (3 more added lines; see GitHub link above)
```

#### 815. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7783-L7784` → after: `L7783-L7784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7783-L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7783-L7784) · [Before (L7783-L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7783-L7784)

```diff
-         this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, OA.m)(ZL.I, (tt => {
-           this.onReply((0, TA.h)(ZL.I, tt), performance.now())
+         this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, jV.l)(Ut.L, (NN => {
+           this.onReply((0, BV.e)(Ut.L, NN), performance.now())
```

#### 816. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7788` → after: `L7788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7788) · [Before (L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7788)

```diff
-         null === this.id ? this.id = tt : tt !== this.id && (this.id = tt, this.sentMs = document.hidden ? null : pt)
+         null === this.id ? this.id = NN : NN !== this.id && (this.id = NN, this.sentMs = document.hidden ? null : nN)
```

#### 817. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7794` → after: `L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7794) · [Before (L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7794)

```diff
-         tt === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(pt - this.sentMs), (0, zG.e)(this.roundTripMs, pt), this.sentMs = null)
+         NN === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(nN - this.sentMs), (0, zH.h)(this.roundTripMs, nN), this.sentMs = null)
```

#### 818. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7866` → after: `L7866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7866) · [Before (L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7866)

```diff
-           pt = tt >= 60 ? this.held / tt : null;
+           nN = NN >= 60 ? this.held / NN : null;
```

#### 819. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7875-L7877` → after: `L7875-L7877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7875-L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7875-L7877) · [Before (L7875-L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7875-L7877)

```diff
-         const Lt = tt.headerWord(rL.K.Pacing),
-           Rt = tt.headerWord(rL.K.PacingLagUs),
-           At = (Lt >>> rL.gb.LagsShift) - (this.word >>> rL.gb.LagsShift) & rL.gb.CountMask,
+         const tN = NN.headerWord(jt.F.Pacing),
+           ON = NN.headerWord(jt.F.PacingLagUs),
+           VN = (tN >>> jt.cb.LagsShift) - (this.word >>> jt.cb.LagsShift) & jt.cb.CountMask,
```

#### 820. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7886` → after: `L7886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7886) · [Before (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7886)

```diff
-         return 0 !== (this.word & rL.gb.Defaulted)
+         return 0 !== (this.word & jt.cb.Defaulted)
```

#### 821. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7898-L7904` → after: `L7898-L7904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7898-L7904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7898-L7904) · [Before (L7898-L7904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7898-L7904)

```diff
-     var he = ht(5315),
-       Le = ht(37353),
-       Re = ht(5336),
-       Ae = ht(45558),
-       be = ht(37345),
-       Ue = ht(5248),
-       Ge = ht(5341);
+     var OF = eN(5407),
+       VF = eN(37330),
+       uF = eN(5421),
+       KF = eN(45465),
+       HF = eN(37328),
+       FF = eN(5332),
+       fF = eN(5425);
```

#### 822. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7937) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7937)

```diff
-         this.shell = tt, this.tracker = new PG.b, this.gpu = new EG, this.pacing = new pe, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpan … [truncated]
+         this.shell = NN, this.tracker = new vH.c, this.gpu = new AH, this.pacing = new tF, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpan … [truncated]
```

#### 823. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7939` → after: `L7939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7939) · [Before (L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7939)

```diff
-         }), (tt => this.shell.Bx(tt))), this.onVisibility = () => {
+         }), (NN => this.shell.Vk(NN))), this.onVisibility = () => {
```

#### 824. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7943` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7943) · [Before (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7943)

```diff
-         }, (0, Le.b)(tt.backend, tt.canvas, tt.adapterVendor), this.tracker.start((() => !tt.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, Ue.c)("wasm", (() => {
+         }, (0, VF.e)(NN.backend, NN.canvas, NN.adapterVendor), this.tracker.start((() => !NN.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, FF.e)("wasm", (() => {
```

#### 825. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7947-L7948` → after: `L7947-L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7947-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7947-L7948) · [Before (L7947-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7947-L7948)

```diff
-           } = (0, Ae.g)();
-           return `${tt.backend}, quality steps aim at up to ${Ge.b.target.maxFps} fps, pixel n ${pt}, msaa ${ht}`
+           } = (0, KF.h)();
+           return `${NN.backend}, quality steps aim at up to ${fF.b.target.maxFps} fps, pixel n ${nN}, msaa ${eN}`
```

#### 826. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7962` → after: `L7962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7962) · [Before (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7962)

```diff
-         this.ping.onFrame(tt.headerWord(rL.K.PingSent), pt), this.sendsStartMs = pt, this.sendsEndMs = ht
+         this.ping.onFrame(NN.headerWord(jt.F.PingSent), nN), this.sendsStartMs = nN, this.sendsEndMs = eN
```

#### 827. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7966` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7966) · [Before (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7966)

```diff
-         this.ping.onFrame(tt.headerWord(rL.K.PingSent), ht);
+         this.ping.onFrame(NN.headerWord(jt.F.PingSent), eN);
```

#### 828. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7969` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7969) · [Before (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7969)

```diff
-         const bt = tt.headerWord(rL.K.TickUs) / 1e3 + (0, DL.L)();
+         const uN = NN.headerWord(jt.F.TickUs) / 1e3 + (0, Zt.O)();
```

#### 829. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7971` → after: `L7971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7971) · [Before (L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7971)

```diff
-         (At.ZY(bt), null === (Rt = this.frameDebug) || void 0 === Rt || Rt.wasmFrame(tt, pt, ht, Lt, At.isSampling(), bt), null !== this.game) && (null === (Ut = this.frameDebug) || void 0 === Ut || Ut.inGame());
+         (VN.pY(uN), null === (ON = this.frameDebug) || void 0 === ON || ON.wasmFrame(NN, nN, eN, tN, VN.isSampling(), uN), null !== this.game) && (null === (KN = this.frameDebug) || void 0 === KN || KN.inGame());
```

#### 830. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7976` → after: `L7976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7976) · [Before (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7976)

```diff
-         this.gpu.onFrame(tt.headerWord(rL.K.GpuSampled), tt.headerWord(rL.K.GpuTimed), tt.headerWord(rL.K.GpuFrameUs), At.isSampling()) && At.onGpuSampleStarted(), At.onFrameCpu(et + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(pt)
+         this.gpu.onFrame(NN.headerWord(jt.F.GpuSampled), NN.headerWord(jt.F.GpuTimed), NN.headerWord(jt.F.GpuFrameUs), VN.isSampling()) && VN.onGpuSampleStarted(), VN.onFrameCpu(FN + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(nN)
```

#### 831. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8003` → after: `L8003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8003) · [Before (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8003)

```diff
-         if (!(pt < ZG.d)) {
+         if (!(nN < QH.e)) {
```

#### 832. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8006` → after: `L8006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8006) · [Before (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8006)

```diff
-             this.firstSpanFps ??= ht, this.initialFps = this.firstSpanFps, this.fpsOverTime = ht, (0, zG.c)(ht, tt)
+             this.firstSpanFps ??= eN, this.initialFps = this.firstSpanFps, this.fpsOverTime = eN, (0, zH.g)(eN, NN)
```

#### 833. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8022` → after: `L8022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8022) · [Before (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8022)

```diff
-           et = Gt ? bt : (0, uG.i)(bt),
+           FN = HN ? uN : (0, pH.f)(uN),
```

#### 834. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8026` → after: `L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8026) · [Before (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8026)

```diff
-           Ot = (0, vG.t)((0, vG.q)(mt), this.unsentPage),
+           LN = (0, UH.x)((0, UH.u)(rN), this.unsentPage),
```

#### 835. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8033` → after: `L8033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8033) · [Before (L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8033)

```diff
-               Kt = (0, nG.e)({
+               TN = (0, kH.j)({
```

#### 836. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8036` → after: `L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8036) · [Before (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8036)

```diff
-                 autoMsaaOff: (0, be.d)()
+                 autoMsaaOff: (0, HF.b)()
```

#### 837. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8038` → after: `L8038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8038) · [Before (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8038)

```diff
-             for (const it of (0, sG.f)()) {
+             for (const hN of (0, CH.e)()) {
```

#### 838. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8041-L8043` → after: `L8041-L8043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8041-L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8041-L8043) · [Before (L8041-L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8041-L8043)

```diff
-               if ((0, dG.gb)(qt)) ot = (0, vG.e)(qt);
-               else if ((0, vG.g)(qt)) ot = Gt[qt];
-               else if ((0, nG.g)(qt)) ot = Kt[qt];
+               if ((0, MH.ab)(RN)) XN = (0, UH.b)(RN);
+               else if ((0, UH.h)(RN)) XN = HN[RN];
+               else if ((0, kH.l)(RN)) XN = TN[RN];
```

#### 839. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8048` → after: `L8048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8048) · [Before (L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8048)

```diff
-                 case "gb":
+                 case "lu":
```

#### 840. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8051-L8052` → after: `L8051-L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8051-L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8051-L8052) · [Before (L8051-L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8051-L8052)

```diff
-                 case "Nb":
-                   ot = (0, Re.G)((0, Ae.g)().n);
+                 case "mu":
+                   XN = (0, uF.w)((0, KF.h)().n);
```

#### 841. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8054` → after: `L8054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8054) · [Before (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8054)

```diff
-                 case "wb":
+                 case "Wu":
```

#### 842. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8057` → after: `L8057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8057) · [Before (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8057)

```diff
-                 case "xb":
+                 case "zu":
```

#### 843. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8060` → after: `L8060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8060) · [Before (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8060)

```diff
-                 case "Hb":
+                 case "qu":
```

#### 844. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8063` → after: `L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8063) · [Before (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8063)

```diff
-                 case "Vb":
+                 case "Au":
```
